/**
 * Relatório do mês em PDF salvo sozinho no Google Drive (GitHub Actions).
 * -----------------------------------------------------------------------
 * Roda no último dia de cada mês (fuso de São Paulo), sem o app aberto:
 *  1. lê a conta de sincronização (Gist privado) com o código da conta;
 *  2. decifra os dados (AES-GCM 256 + gzip, o mesmo formato do app);
 *  3. abre o próprio app num navegador sem tela, com esses dados, e gera o
 *     PDF com a mesma função do botão PDF (Configurações › Backup Dados);
 *  4. salva o PDF na pasta do Drive escolhida no app (a mesma dos backups,
 *     que vem nos dados: config.drivePasta), com o nome "Relatório AAAA-MM.pdf".
 *     Se o arquivo do mês já existe na pasta, ele é atualizado.
 *
 * O acesso ao Drive é o mesmo tipo do backup (drive.file: só arquivos e
 * pastas que o próprio app criou ou que a pessoa escolheu), mas com uma
 * autorização que não expira em 1 hora (refresh token).
 *
 * Segredos do repositório (Settings › Secrets and variables › Actions):
 *   MF_CODIGO_CONTA          código da conta de sincronização (começa com "MF1.")
 *   MF_GOOGLE_CLIENT_ID      ID do cliente OAuth do projeto do Google Cloud
 *   MF_GOOGLE_CLIENT_SECRET  chave secreta desse cliente
 *   MF_GOOGLE_REFRESH_TOKEN  autorização de longa duração (escopo drive.file)
 *
 * O repositório é público: este script nunca escreve no log os dados, o
 * código da conta, as chaves ou o nome da pasta. Variáveis opcionais:
 *   MF_MES=AAAA-MM    gera um mês específico (rodada manual)
 *   MF_FORCAR=1       salva mesmo que hoje não seja o último dia do mês
 *   MF_SEM_ENVIO=1    só gera o PDF (teste), sem mandar ao Drive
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

// token de acesso de 1 hora a partir da autorização de longa duração
async function tokenGoogle() {
  const id = (process.env.MF_GOOGLE_CLIENT_ID || "").trim(), segredo = (process.env.MF_GOOGLE_CLIENT_SECRET || "").trim(), refresh = (process.env.MF_GOOGLE_REFRESH_TOKEN || "").trim();
  if (!id || !segredo || !refresh) falhar("Faltam os segredos MF_GOOGLE_CLIENT_ID, MF_GOOGLE_CLIENT_SECRET e/ou MF_GOOGLE_REFRESH_TOKEN.");
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: id, client_secret: segredo, refresh_token: refresh, grant_type: "refresh_token" })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) {
    falhar(j.error === "invalid_grant"
      ? "O Google recusou a autorização (MF_GOOGLE_REFRESH_TOKEN expirou ou foi revogada). Gere outra e atualize o segredo."
      : "O Google recusou o login do cliente OAuth (" + (j.error || r.status) + "). Confira MF_GOOGLE_CLIENT_ID e MF_GOOGLE_CLIENT_SECRET.");
  }
  if (j.scope && !/drive\.file/.test(j.scope)) falhar("A autorização não tem o acesso drive.file.");
  return j.access_token;
}

async function drive(token, url, opcoes) {
  const r = await fetch(url, Object.assign({}, opcoes, { headers: Object.assign({ Authorization: "Bearer " + token }, (opcoes && opcoes.headers) || {}) }));
  const j = await r.json().catch(() => null);
  if (!r.ok) {
    const e = new Error("Drive " + r.status); e.status = r.status; throw e;
  }
  return j;
}

async function salvarNoDrive(pdf, nome, idPasta) {
  const token = await tokenGoogle();
  try { await drive(token, `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(idPasta)}?fields=id,trashed`); }
  catch (e) { falhar(e.status === 404 ? "A pasta do Drive escolhida no app não foi encontrada por esta autorização (escolha a pasta de novo no app, ou gere a autorização com o mesmo cliente OAuth do app)." : "O Drive recusou o acesso à pasta (erro " + e.status + ")."); }
  const q = encodeURIComponent(`'${idPasta}' in parents and trashed=false and name='${nome.replace(/'/g, "\\'")}'`);
  const lista = await drive(token, `https://www.googleapis.com/drive/v3/files?q=${q}&pageSize=1&fields=files(id)&spaces=drive`);
  const existente = lista && lista.files && lista.files[0] ? lista.files[0].id : null;
  const limite = "mm" + Math.random().toString(36).slice(2);
  const meta = existente ? { name: nome, mimeType: "application/pdf" } : { name: nome, mimeType: "application/pdf", parents: [idPasta] };
  const corpo = Buffer.concat([
    Buffer.from(`--${limite}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${limite}\r\nContent-Type: application/pdf\r\n\r\n`),
    pdf, Buffer.from(`\r\n--${limite}--`)
  ]);
  const url = existente
    ? `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(existente)}?uploadType=multipart&fields=id`
    : "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id";
  try { await drive(token, url, { method: existente ? "PATCH" : "POST", headers: { "Content-Type": `multipart/related; boundary=${limite}` }, body: corpo }); }
  catch (e) { falhar("O Drive recusou salvar o PDF (erro " + e.status + ")."); }
  return !!existente;
}

(async () => {
  const hoje = hojeSP();
  const amanha = hojeSP(Date.now() + 24 * 3600 * 1000);
  const ultimoDia = amanha.slice(8) === "01";
  if (!ultimoDia && process.env.MF_FORCAR !== "1" && !process.env.MF_MES) {
    console.log(`Hoje (${hoje}) não é o último dia do mês: nada a salvar.`);
    return;
  }
  // mês pedido na mão ("2026-1" vira "2026-01"); sem pedido, o mês de hoje
  const pedido = String(process.env.MF_MES || "").trim().match(/^(\d{4})[-/](\d{1,2})$/);
  const mes = pedido && +pedido[2] >= 1 && +pedido[2] <= 12 ? `${pedido[1]}-${pedido[2].padStart(2, "0")}` : hoje.slice(0, 7);
  const conta = lerCodigo(process.env.MF_CODIGO_CONTA);
  if (!conta) falhar("O segredo MF_CODIGO_CONTA está vazio ou não é um código da conta (começa com MF1.).");
  const semEnvio = process.env.MF_SEM_ENVIO === "1";

  const dados = await lerDados(conta);
  const pasta = dados.config && dados.config.drivePasta;
  if (!semEnvio && !(pasta && pasta.id)) falhar("Nenhuma pasta do Drive escolhida no app. Abra o app › Configurações › Backup Dados › PDF › Salvar no Google Drive e escolha a pasta.");
  const pdf = await gerarPdf(dados, mes);
  if (pdf.slice(0, 5).toString() !== "%PDF-") falhar("O PDF gerado veio inválido.");
  const nome = `Relatório ${mes}.pdf`; // AAAA-MM, mês sempre com 2 dígitos (2026-01)
  console.log(`PDF de ${mes} gerado (${Math.round(pdf.length / 1024)} KB).`);
  if (semEnvio) { fs.writeFileSync(process.env.MF_SAIDA || `relatorio-${mes}.pdf`, pdf); console.log("Teste: nada enviado ao Drive."); return; }
  const atualizado = await salvarNoDrive(pdf, nome, pasta.id);
  console.log(`"${nome}" ${atualizado ? "atualizado" : "salvo"} na pasta do Drive escolhida no app.`);
})().catch((e) => falhar("Falhou: " + (e && e.message ? e.message.split("\n")[0] : "erro desconhecido")));
