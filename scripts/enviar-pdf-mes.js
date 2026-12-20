/**
 * Envio automático do relatório do mês em PDF (GitHub Actions).
 * -----------------------------------------------------------------------
 * Roda no último dia de cada mês (fuso de São Paulo):
 *  1. lê a conta de sincronização (Gist privado) com o código da conta;
 *  2. decifra os dados (AES-GCM 256 + gzip, o mesmo formato do app);
 *  3. abre o próprio app num navegador sem tela, com esses dados, e gera o
 *     PDF com a mesma função do botão PDF (Configurações › Backup Dados);
 *  4. envia o PDF por e-mail pelo Gmail (senha de app).
 *
 * Segredos do repositório (Settings › Secrets and variables › Actions):
 *   MF_CODIGO_CONTA   código da conta de sincronização (começa com "MF1.")
 *   MF_EMAIL          endereço do Gmail que envia e recebe o relatório
 *   MF_GMAIL_SENHA    senha de app do Gmail (16 letras)
 *
 * O repositório é público: este script nunca escreve os dados, o código da
 * conta, o e-mail ou a senha no log. Variáveis opcionais:
 *   MF_MES=AAAA-MM    gera um mês específico (envio manual)
 *   MF_FORCAR=1       envia mesmo que hoje não seja o último dia do mês
 *   MF_SEM_ENVIO=1    só gera o PDF (teste), sem mandar e-mail
 * -----------------------------------------------------------------------
 */
"use strict";
const path = require("path");
const fs = require("fs");
const zlib = require("zlib");
const { webcrypto } = require("crypto");

const FUSO = "America/Sao_Paulo";
const ARQUIVO = "muller-mendes-conta.json";

function falhar(msg) { console.error("::error::" + msg); process.exit(1); }
const b64 = (s) => Buffer.from(s.replace(/-/g, "+").replace(/_/g, "/"), "base64");

// data de hoje (AAAA-MM-DD) no fuso de São Paulo
function hojeSP(ms) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: FUSO, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms || Date.now()));
}

function lerCodigo(txt) {
  const m = String(txt || "").replace(/\s+/g, "").match(/MF1\.([A-Za-z0-9_-]+)/);
  if (!m) return null;
  try { const j = JSON.parse(b64(m[1]).toString("utf8")); return j && j.g && j.t && j.k ? j : null; } catch (e) { return null; }
}

async function lerDados(conta) {
  const r = await fetch("https://api.github.com/gists/" + encodeURIComponent(conta.g), {
    headers: { Authorization: "Bearer " + conta.t, Accept: "application/vnd.github+json", "User-Agent": "relatorio-mensal" }
  });
  if (r.status === 401) falhar("A chave do GitHub do código da conta não vale mais (refaça o segredo MF_CODIGO_CONTA).");
  if (r.status === 404) falhar("A conta de sincronização não foi encontrada (o código da conta mudou?).");
  if (!r.ok) falhar("O GitHub respondeu com erro " + r.status + " ao ler a conta.");
  const j = await r.json();
  const f = j.files && j.files[ARQUIVO];
  if (!f) falhar("O arquivo da conta não está no Gist.");
  const txt = f.truncated && f.raw_url ? await (await fetch(f.raw_url, { headers: { Authorization: "Bearer " + conta.t } })).text() : f.content;
  const env = JSON.parse(txt);
  const chave = await webcrypto.subtle.importKey("raw", b64(conta.k), "AES-GCM", false, ["decrypt"]);
  let bytes;
  try { bytes = Buffer.from(await webcrypto.subtle.decrypt({ name: "AES-GCM", iv: b64(env.iv) }, chave, b64(env.c))); }
  catch (e) { falhar("Não consegui decifrar os dados (a chave do código da conta não confere)."); }
  if (env.z) bytes = zlib.gunzipSync(bytes);
  const conteudo = JSON.parse(bytes.toString("utf8"));
  if (!conteudo || !conteudo.dados) falhar("A conta não tem dados.");
  return conteudo.dados;
}

async function gerarPdf(dados, mes) {
  const { chromium } = require("playwright");
  const raiz = path.resolve(__dirname, "..");
  const nav = await chromium.launch();
  try {
    const ctx = await nav.newContext({ timezoneId: FUSO, locale: "pt-BR", serviceWorkers: "block" });
    // os dados entram no armazenamento do app antes de ele abrir
    await ctx.addInitScript((txt) => { try { localStorage.setItem("investidorMestre:v1", txt); } catch (e) { /* ignora */ } }, JSON.stringify(dados));
    const pag = await ctx.newPage();
    await pag.goto("file://" + path.join(raiz, "index.html"));
    await pag.waitForFunction(() => typeof window.MM_pdfDoMes === "function", null, { timeout: 60000 });
    const b64pdf = await pag.evaluate(async (m) => {
      const blob = window.MM_pdfDoMes(m);
      const bytes = new Uint8Array(await blob.arrayBuffer());
      let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      return btoa(s);
    }, mes);
    return Buffer.from(b64pdf, "base64");
  } finally { await nav.close(); }
}

async function enviar(pdf, mes, email, senha) {
  const nodemailer = require("nodemailer");
  const t = nodemailer.createTransport({ service: "gmail", auth: { user: email, pass: senha } });
  const nomeMes = new Date(mes + "-15T12:00:00Z").toLocaleDateString("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" });
  await t.sendMail({
    from: email, to: email,
    subject: `Relatório do mês — ${nomeMes}`,
    text: `Segue em anexo o relatório de ${nomeMes}, gerado automaticamente no último dia do mês.\n\nOs totais contam só o que está Pago.`,
    attachments: [{ filename: `relatorio-${mes}.pdf`, content: pdf, contentType: "application/pdf" }]
  });
}

(async () => {
  const hoje = hojeSP();
  const amanha = hojeSP(Date.now() + 24 * 3600 * 1000);
  const ultimoDia = amanha.slice(8) === "01";
  if (!ultimoDia && process.env.MF_FORCAR !== "1" && !process.env.MF_MES) {
    console.log(`Hoje (${hoje}) não é o último dia do mês: nada a enviar.`);
    return;
  }
  const mes = /^\d{4}-\d{2}$/.test(process.env.MF_MES || "") ? process.env.MF_MES : hoje.slice(0, 7);
  const conta = lerCodigo(process.env.MF_CODIGO_CONTA);
  if (!conta) falhar("O segredo MF_CODIGO_CONTA está vazio ou não é um código da conta (começa com MF1.).");
  const semEnvio = process.env.MF_SEM_ENVIO === "1";
  const email = (process.env.MF_EMAIL || "").trim(), senha = (process.env.MF_GMAIL_SENHA || "").replace(/\s+/g, "");
  if (!semEnvio && (!email || !senha)) falhar("Faltam os segredos MF_EMAIL e/ou MF_GMAIL_SENHA.");

  const dados = await lerDados(conta);
  const pdf = await gerarPdf(dados, mes);
  if (pdf.slice(0, 5).toString() !== "%PDF-") falhar("O PDF gerado veio inválido.");
  console.log(`PDF de ${mes} gerado (${Math.round(pdf.length / 1024)} KB).`);
  if (semEnvio) { fs.writeFileSync(process.env.MF_SAIDA || `relatorio-${mes}.pdf`, pdf); console.log("Teste: e-mail não enviado."); return; }
  try { await enviar(pdf, mes, email, senha); }
  catch (e) { falhar("O Gmail recusou o envio" + (e && e.responseCode ? " (código " + e.responseCode + ")" : "") + ". Confira MF_EMAIL e a senha de app em MF_GMAIL_SENHA."); }
  console.log("E-mail enviado.");
})().catch((e) => falhar("Falhou: " + (e && e.message ? e.message.split("\n")[0] : "erro desconhecido")));
