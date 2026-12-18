// Testes automáticos do app (rodam no GitHub a cada PR e podem rodar no computador):
//   npm install --no-save playwright && npx playwright install chromium && node tests/testar.js
// 1) passa por todas as guias em 3 tamanhos de tela clicando nos botões (menos os que apagam,
//    importam ou falam com serviços de fora) e procura erros e rolagem horizontal;
// 2) cadastra entrada, despesa, banco, meta, investimento, ação e transferência e confere
//    que tudo continua lá depois de recarregar;
// 3) confere a linha dos meses (um toque seleciona o mês, dois abrem o calendário).
// O app roda com os dados de demonstração; pedidos para fora do computador são bloqueados.
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");

const RAIZ = path.resolve(__dirname, "..");
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon" };
const PERIGO = /remover|excluir|apagar|limpar|resetar|sair|desconectar|deslogar|importar|exportar|drive|agenda|sinc|gist|pdf|baixar|imprimir|recarregar|logout|backup/i;
const TAMANHOS = [["computador", { viewport: { width: 1440, height: 900 } }], ["ipad", { viewport: { width: 1024, height: 1366 }, hasTouch: true }], ["celular", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }]];
const erros = [];
const falha = (msg) => erros.push(msg);

function servidor() {
  return new Promise((ok) => {
    const s = http.createServer((req, res) => {
      const rel = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "") || "index.html";
      const arq = path.join(RAIZ, rel);
      if (!arq.startsWith(RAIZ) || !fs.existsSync(arq) || fs.statSync(arq).isDirectory()) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { "Content-Type": TIPOS[path.extname(arq)] || "application/octet-stream" });
      fs.createReadStream(arq).pipe(res);
    }).listen(0, "127.0.0.1", () => ok(s));
  });
}

async function novaPagina(nav, op, rotulo, base) {
  const p = await nav.newPage(op);
  p.rotulo = rotulo;
  await p.route("**/*", (r) => (new URL(r.request().url()).hostname === "127.0.0.1" ? r.continue() : r.abort()));
  p.on("pageerror", (e) => falha(`[${p.rotulo}] erro na página: ${e.message}`));
  p.on("console", (m) => { const t = m.text(); if (m.type() === "error" && !/ERR_|Failed to (fetch|load)|net::|403|404/.test(t)) falha(`[${p.rotulo}] console: ${t}`); });
  p.on("dialog", (d) => d.dismiss());
  await p.goto(base + "/index.html");
  await p.waitForTimeout(2000);
  return p;
}

async function percorrerGuias(nav, base) {
  let total = 0;
  for (const [nome, op] of TAMANHOS) {
    const p = await novaPagina(nav, op, nome, base);
    const secoes = await p.$$eval("#navPrincipal button[data-secao]", (bs) => bs.map((x) => x.dataset.secao));
    for (const s of secoes) {
      const ir = () => p.evaluate((s) => document.querySelector(`#navPrincipal button[data-secao="${s}"]`).click(), s);
      await ir(); await p.waitForTimeout(500); p.rotulo = `${nome}/${s}`;
      const larg = await p.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      if (larg[0] > larg[1] + 1) falha(`[${p.rotulo}] rolagem horizontal: página ${larg[0]}px > tela ${larg[1]}px`);
      const acoes = await p.$$eval("#conteudo [data-acao]", (els) => [...new Set(els.map((e) => e.dataset.acao))]);
      for (const a of acoes) {
        if (PERIGO.test(a)) continue;
        p.rotulo = `${nome}/${s}/${a}`; total++;
        await p.evaluate((a) => { const el = document.querySelector(`#conteudo [data-acao="${a}"]`); if (el) el.click(); }, a);
        await p.waitForTimeout(180);
        const modal = await p.evaluate(() => { const m = document.getElementById("modal"); return m && m.classList.contains("on") ? [m.scrollWidth, m.clientWidth] : null; });
        if (modal && modal[0] > modal[1] + 2) falha(`[${p.rotulo}] janela com rolagem horizontal ${modal[0]}>${modal[1]}`);
        await p.keyboard.press("Escape"); await p.waitForTimeout(60); await p.keyboard.press("Escape");
        await p.evaluate(() => { const s = document.getElementById("scrim"); if (s) s.click(); });
        await p.waitForTimeout(100);
        await ir(); await p.waitForTimeout(120);
      }
    }
    await p.close();
  }
  return total;
}

async function cadastros(nav, base) {
  const p = await novaPagina(nav, TAMANHOS[0][1], "cadastros", base);
  const chave = await p.evaluate(() => Object.keys(localStorage).sort((a, b) => localStorage[b].length - localStorage[a].length)[0]);
  const conta = (k) => p.evaluate(([c, k]) => { const d = JSON.parse(localStorage[c] || "{}"); return Array.isArray(d[k]) ? d[k].length : -1; }, [chave, k]);
  const CASOS = [["entradas", "nova-entrada", "entradas"], ["despesas", "nova-despesa", "despesas"], ["bancos", "nova-banco", "bancos"], ["metas", "nova-meta", "metas"],
    ["investimentos", "novo-investimento", "investimentos"], ["acoes", "novo-ativo", "acoes"], ["bancos", "nova-transferencia", "transferencias"]];
  const esperado = {};
  for (const [sec, acao, k] of CASOS) {
    p.rotulo = `cadastros/${acao}`;
    await p.evaluate((s) => document.querySelector(`#navPrincipal button[data-secao="${s}"]`).click(), sec);
    await p.waitForTimeout(400);
    const antes = await conta(k);
    const achou = await p.evaluate((a) => { const e = document.querySelector(`[data-acao="${a}"]`); if (e) e.click(); return !!e; }, acao);
    if (!achou) { falha(`[${p.rotulo}] botão não encontrado na guia ${sec}`); continue; }
    await p.waitForTimeout(400);
    await p.evaluate(() => {
      const m = document.getElementById("modal"), hoje = new Date().toISOString().slice(0, 10);
      m.querySelectorAll("input,select,textarea").forEach((i) => {
        if (["hidden", "checkbox", "radio", "file"].includes(i.type) || i.disabled) return;
        if (i.tagName === "SELECT") { if (!i.value && i.options.length > 1) i.selectedIndex = 1; return; }
        if (i.value) return;
        if (i.type === "date") i.value = hoje;
        else if (i.type === "month") i.value = hoje.slice(0, 7);
        else if (/dia/i.test(i.id)) i.value = "10";
        else if (i.type === "number" || i.inputMode === "decimal" || /valor|qtd|preco|quant|limite|alvo/i.test(i.id)) i.value = "100";
        else i.value = /ticker/i.test(i.id) ? "TEST3" : "Teste";
        i.dispatchEvent(new Event("input", { bubbles: true }));
      });
      const b = document.getElementById("btnSalvar"); if (b) b.click();
    });
    await p.waitForTimeout(500);
    const depois = await conta(k);
    if (depois !== antes + 1) falha(`[${p.rotulo}] não salvou: ${k} ${antes} -> ${depois}`);
    esperado[k] = depois;
    await p.keyboard.press("Escape"); await p.waitForTimeout(150);
  }
  await p.reload(); await p.waitForTimeout(2000);
  for (const k of Object.keys(esperado)) {
    const n = await conta(k);
    if (n !== esperado[k]) falha(`[cadastros] depois de recarregar, ${k} tem ${n} (esperado ${esperado[k]})`);
  }
  await p.close();
}

async function linhaDosMeses(nav, base) {
  const p = await novaPagina(nav, TAMANHOS[2][1], "linha dos meses", base);
  const meses = await p.$$eval("#linhaAno .la-mes", (bs) => bs.map((b) => b.dataset.mes || "").filter(Boolean));
  const alvo = meses.length > 1 ? meses[meses.length - 2] : null;   // um mês antes do atual
  if (!alvo) { await p.close(); return; }
  const sel = `#linhaAno .la-mes[data-mes="${alvo}"]`;
  await p.click(sel); await p.waitForTimeout(600);
  // um toque: marca o mês e abre o calendário por cima
  const marcado = await p.$eval("#linhaAno .la-mes.sel", (e) => e.dataset.mes).catch(() => null);
  if (marcado !== alvo) falha(`[linha dos meses] um toque não marcou ${alvo} (marcado: ${marcado})`);
  if (!(await p.evaluate(() => document.getElementById("modal").classList.contains("on")))) falha("[linha dos meses] um toque não abriu o calendário");
  // ao fechar, o Dashboard continua no mês tocado
  await p.keyboard.press("Escape"); await p.waitForTimeout(400);
  if (await p.evaluate(() => document.getElementById("modal").classList.contains("on"))) falha("[linha dos meses] o calendário não fechou");
  const ainda = await p.$eval("#linhaAno .la-mes.sel", (e) => e.dataset.mes).catch(() => null);
  if (ainda !== alvo) falha(`[linha dos meses] depois de fechar o calendário, o mês marcado virou ${ainda}`);
  await p.close();
}

(async () => {
  const srv = await servidor();
  const base = `http://127.0.0.1:${srv.address().port}`;
  const nav = await chromium.launch();
  try {
    const total = await percorrerGuias(nav, base);
    await cadastros(nav, base);
    await linhaDosMeses(nav, base);
    console.log(`Botões testados: ${total}`);
  } finally { await nav.close(); srv.close(); }
  if (erros.length) { console.log(`\n${erros.length} problema(s):\n` + [...new Set(erros)].join("\n")); process.exit(1); }
  console.log("Tudo certo: nenhum erro.");
})().catch((e) => { console.error(e); process.exit(1); });
