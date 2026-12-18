// Clima das datas comemorativas: partículas bem suaves caindo pela tela (neve no
// Natal, confete no Carnaval, pétalas na Páscoa...) e uma decoração fina nas
// bordas do app (varal de luzes ou bandeirinhas no topo e um filete nas
// laterais). Tudo num <canvas> fixo que não recebe toques e fica abaixo das
// janelas, então nada cobre os botões nem as informações.
// A data vem da lista de feriados da linha dos meses (window.Feriados).
// Para testar outra data: ?festa=carnaval (ou natal, pascoa, anonovo...).
(function () {
  "use strict";

  var C = {
    natal: ["#FF4D5E", "#FFD45C", "#2EE59D", "#38B6FF", "#FF8AC0"],
    ouro: ["#FFD45C", "#FFF3C4", "#FFFFFF", "#E8C873"],
    carnaval: ["#FF2E92", "#FFD45C", "#00E5FF", "#2EE59D", "#A66BFF", "#FF8A3D"],
    pastel: ["#FFB3C7", "#FFE59A", "#B8F2D0", "#B9D8FF", "#D9C2FF"],
    brasil: ["#00B347", "#FFDF00", "#2F6BFF", "#FFFFFF"],
    sp: ["#FFFFFF", "#C8102E", "#5A6470"],
    minas: ["#FFFFFF", "#E0283C"],
    trabalho: ["#FFA726", "#FFD45C", "#9AA8B4"],
    kente: ["#FFD45C", "#E0283C", "#00B347", "#FF8A3D"],
    cores: ["#FF5C6A", "#FFD45C", "#00C8E8", "#2EE59D", "#A66BFF"]
  };

  // tema: partículas (tipo, cores, densidade), enfeite do topo e cores das laterais
  var TEMAS = {
    natal: { titulo: "Natal", part: [["neve", ["#FFFFFF"], 1]], topo: "luzes", topoCores: C.natal, lados: ["#FF4D5E", "#FFFFFF"] },
    anonovo: { titulo: "Ano Novo", part: [["brilho", C.ouro, 0.6], ["confete", C.ouro, 0.4]], topo: "estrelas", topoCores: C.ouro, lados: ["#FFD45C", "#FFF3C4"] },
    aniversariosp: { titulo: "Aniversário de São Paulo", part: [["confete", C.sp, 0.7]], topo: "bandeiras", topoCores: C.sp, lados: ["#FFFFFF", "#1A1A1A"] },
    carnaval: { titulo: "Carnaval", part: [["confete", C.carnaval, 1.1], ["serpentina", C.carnaval, 0.15]], topo: "bandeiras", topoCores: C.carnaval, lados: C.carnaval },
    pascoa: { titulo: "Páscoa", part: [["petala", C.pastel, 0.7]], topo: "bandeiras", topoCores: C.pastel, lados: C.pastel },
    tiradentes: { titulo: "Tiradentes", part: [["petala", C.minas, 0.5]], topo: "bandeiras", topoCores: C.minas, lados: C.minas },
    trabalho: { titulo: "Dia do Trabalho", part: [["brilho", C.trabalho, 0.5]], topo: "bandeiras", topoCores: C.trabalho, lados: C.trabalho },
    corpuschristi: { titulo: "Corpus Christi", part: [["petala", C.cores, 0.8]], topo: "bandeiras", topoCores: C.cores, lados: C.cores },
    novejulho: { titulo: "9 de Julho", part: [["confete", C.sp, 0.6]], topo: "bandeiras", topoCores: C.sp, lados: ["#FFFFFF", "#1A1A1A"] },
    independencia: { titulo: "Independência do Brasil", part: [["confete", C.brasil, 0.8]], topo: "bandeiras", topoCores: C.brasil, lados: ["#00B347", "#FFDF00"] },
    criancas: { titulo: "Dia das Crianças", part: [["balao", C.cores, 0.35], ["confete", C.cores, 0.4]], topo: "bandeiras", topoCores: C.cores, lados: C.cores },
    republica: { titulo: "Proclamação da República", part: [["brilho", ["#FFFFFF", "#FFDF00"], 0.5], ["confete", C.brasil, 0.4]], topo: "estrelas", topoCores: ["#FFFFFF", "#FFDF00"], lados: ["#00B347", "#FFDF00"] },
    conscienciaNegra: { titulo: "Consciência Negra", part: [["petala", C.kente, 0.6]], topo: "bandeiras", topoCores: C.kente, lados: C.kente },
    justica: { titulo: "Dia da Justiça", part: [["brilho", C.ouro, 0.5]], topo: "estrelas", topoCores: C.ouro, lados: ["#E8C873", "#FFF3C4"] }
  };

  // nome do feriado na lista -> tema (Páscoa = Sexta-feira Santa + 2 dias)
  var REGRAS = [
    [/^Confraterniza/, "anonovo"], [/^Aniversário da Cidade de São Paulo/, "aniversariosp"], [/^Carnaval/, "carnaval"],
    [/^Sexta-feira Santa/, "pascoa", 2], [/^Tiradentes/, "tiradentes"], [/^Dia do Trabalho/, "trabalho"],
    [/^Corpus Christi/, "corpuschristi"], [/^Revolução Constitucionalista/, "novejulho"], [/^Independência/, "independencia"],
    [/^Nossa Senhora Aparecida/, "criancas"], [/^Proclamação da República/, "republica"],
    [/^Dia Nacional de Zumbi/, "conscienciaNegra"], [/^Dia da Justiça/, "justica", 0, true], [/^Natal$/, "natal"]
  ];

  function isoDe(dt) { return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0"); }
  function somaDias(iso, n) { return isoDe(new Date(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10) + n)); }

  // o tema do mês: a próxima data (ou a de hoje); se todas passaram, a última.
  // Num mês com data principal (o Natal em dezembro), a secundária fica de fora.
  function escolher(hoje) {
    if (!window.Feriados) return null;
    var mes = hoje.slice(0, 7), vistos = {}, lista = [];
    window.Feriados.doAno(+hoje.slice(0, 4)).forEach(function (f) {
      if (f.tipo === "recesso") return;
      for (var i = 0; i < REGRAS.length; i++) {
        var r = REGRAS[i];
        if (!r[0].test(f.nome)) continue;
        var data = r[2] ? somaDias(f.inicio, r[2]) : f.inicio;
        if (data.slice(0, 7) === mes && !vistos[r[1]]) { vistos[r[1]] = 1; lista.push({ tema: r[1], data: data, secundario: !!r[3] }); }
        break;
      }
    });
    if (lista.some(function (x) { return !x.secundario; })) lista = lista.filter(function (x) { return !x.secundario; });
    if (!lista.length) return null;
    lista.sort(function (a, b) { return a.data < b.data ? -1 : 1; });
    for (var j = 0; j < lista.length; j++) if (lista[j].data >= hoje) return lista[j];
    return lista[lista.length - 1];
  }

  // ---------- desenho ----------
  var cv = null, ctx = null, tema = null, nomeTema = "", parts = [], W = 0, H = 0, dpr = 1, ultimo = 0, rodando = false, quieto = false;
  var TOPO = 12;   // altura do varal (px): fica na faixa de cima, antes do conteúdo

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pega(arr) { return arr[(Math.random() * arr.length) | 0]; }

  function nova(tipo, cores, espalhar) {
    var p = { tipo: tipo, cor: pega(cores), x: rnd(0, W), y: espalhar ? rnd(-20, H) : rnd(-40, -10), fase: rnd(0, 6.28), rot: rnd(0, 6.28) };
    if (tipo === "neve") { p.r = rnd(0.9, 2.4); p.vy = rnd(12, 26); p.vx = rnd(-4, 4); p.a = rnd(0.25, 0.6); }
    else if (tipo === "confete") { p.r = rnd(2.5, 4.5); p.vy = rnd(22, 42); p.vx = rnd(-8, 8); p.vr = rnd(-2, 2); p.a = rnd(0.35, 0.6); }
    else if (tipo === "serpentina") { p.r = rnd(10, 16); p.vy = rnd(18, 28); p.vx = rnd(-5, 5); p.vr = rnd(-1, 1); p.a = 0.55; }
    else if (tipo === "petala") { p.r = rnd(3, 5); p.vy = rnd(16, 28); p.vx = rnd(-10, 10); p.vr = rnd(-1.2, 1.2); p.a = rnd(0.45, 0.75); }
    else if (tipo === "brilho") { p.r = rnd(1, 2.4); p.vy = rnd(3, 8); p.vx = rnd(-2, 2); p.a = 0; p.vida = rnd(0, 1); p.vel = rnd(0.15, 0.35); if (!espalhar) p.y = rnd(0, H); }
    else if (tipo === "balao") { p.r = rnd(6, 9); p.vy = -rnd(14, 24); p.vx = rnd(-3, 3); p.a = 0.5; p.y = espalhar ? rnd(0, H + 40) : H + rnd(10, 60); }
    return p;
  }

  function popular() {
    parts = [];
    if (!tema || quieto) return;
    var base = Math.min(70, Math.max(18, (W * H) / 22000));
    tema.part.forEach(function (def) {
      var n = Math.round(base * def[2]);
      for (var i = 0; i < n; i++) { var p = nova(def[0], def[1], true); p.cores = def[1]; parts.push(p); }
    });
  }

  function redimensionar() {
    if (!cv) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    popular();
    if (quieto) desenhar(0, 0);
  }

  function estrela(x, y, r) {
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill();
  }

  // varal do topo: fio com luzes que piscam, bandeirinhas que balançam ou estrelinhas
  function desenharTopo(t) {
    var cores = tema.topoCores, passo = tema.topo === "bandeiras" ? 22 : 26, vao = passo * 4;
    ctx.save();
    ctx.globalAlpha = 0.55; ctx.strokeStyle = "#C9D6DF"; ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (var x0 = 0; x0 < W; x0 += vao) { ctx.moveTo(x0, 1); ctx.quadraticCurveTo(x0 + vao / 2, 7, x0 + vao, 1); }
    ctx.stroke();
    var k = 0;
    for (var x = passo / 2; x < W; x += passo, k++) {
      var u = ((x % vao) / vao), y = 1 + 12 * u * (1 - u);   // acompanha a curva do fio
      var cor = cores[k % cores.length];
      if (tema.topo === "luzes") {
        var brilho = quieto ? 0.85 : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + k * 1.7));
        ctx.globalAlpha = 0.7; ctx.fillStyle = "#5A6470"; ctx.fillRect(x - 1.2, y, 2.4, 2);
        ctx.globalAlpha = brilho * 0.35; ctx.fillStyle = cor; ctx.beginPath(); ctx.arc(x, y + 5, 5.5, 0, 6.29); ctx.fill();
        ctx.globalAlpha = brilho; ctx.beginPath(); ctx.ellipse(x, y + 5, 2.2, 3, 0, 0, 6.29); ctx.fill();
      } else if (tema.topo === "bandeiras") {
        var ang = quieto ? 0 : Math.sin(t * 1.4 + k * 0.9) * 0.12;
        ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
        ctx.globalAlpha = 0.75; ctx.fillStyle = cor;
        ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.lineTo(0, TOPO - 2); ctx.closePath(); ctx.fill();
        ctx.restore();
      } else {
        var tw = quieto ? 0.8 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.8 + k * 2.3));
        ctx.globalAlpha = tw; ctx.fillStyle = cor; estrela(x, y + 5, 3.6);
      }
    }
    ctx.restore();
  }

  // filetes nas laterais (bem finos, por fora do conteúdo)
  function desenharLados() {
    var cores = tema.lados, larg = W < 700 ? 2 : 3, seg = 14;
    ctx.save(); ctx.globalAlpha = 0.4;
    for (var y = 0, k = 0; y < H; y += seg, k++) {
      ctx.fillStyle = cores[k % cores.length];
      ctx.fillRect(0, y, larg, seg); ctx.fillRect(W - larg, y, larg, seg);
    }
    ctx.restore();
  }

  function desenharPart(p, dt, t) {
    if (dt) {
      p.y += p.vy * dt; p.x += (p.vx + Math.sin(t * 0.8 + p.fase) * 6) * dt; p.rot += (p.vr || 0) * dt;
      if (p.tipo === "brilho") { p.vida += p.vel * dt; if (p.vida > 1) { Object.assign(p, nova("brilho", p.cores, false), { cores: p.cores }); } }
      if (p.y > H + 30 || (p.tipo === "balao" && p.y < -40) || p.x < -40 || p.x > W + 40) Object.assign(p, nova(p.tipo, p.cores, false), { cores: p.cores });
    }
    ctx.fillStyle = p.cor; ctx.strokeStyle = p.cor;
    if (p.tipo === "neve") { ctx.globalAlpha = p.a; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.29); ctx.fill(); }
    else if (p.tipo === "brilho") { ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, p.vida)) * 0.8; estrela(p.x, p.y, p.r * 1.8); }
    else if (p.tipo === "balao") {
      ctx.globalAlpha = p.a; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * 0.85, p.r, 0, 0, 6.29); ctx.fill();
      ctx.globalAlpha = p.a * 0.6; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(p.x, p.y + p.r); ctx.quadraticCurveTo(p.x + 3, p.y + p.r + 8, p.x - 1, p.y + p.r + 16); ctx.stroke();
    } else {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.a;
      if (p.tipo === "confete") { ctx.scale(1, Math.cos(t * 3 + p.fase)); ctx.fillRect(-p.r / 2, -p.r, p.r, p.r * 2); }
      else if (p.tipo === "petala") { ctx.beginPath(); ctx.ellipse(0, 0, p.r * 0.6, p.r, 0, 0, 6.29); ctx.fill(); }
      else if (p.tipo === "serpentina") { ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.bezierCurveTo(6, -p.r / 3, -6, p.r / 3, 0, p.r); ctx.stroke(); }
      ctx.restore();
    }
  }

  function desenhar(t, dt) {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < parts.length; i++) desenharPart(parts[i], dt, t);
    ctx.globalAlpha = 1;
    desenharLados();
    desenharTopo(t);
  }

  function quadro(ms) {
    if (!rodando) return;
    requestAnimationFrame(quadro);
    if (document.hidden || ms - ultimo < 33) return;   // ~30 quadros por segundo: leve para a bateria
    var dt = ultimo ? Math.min(0.1, (ms - ultimo) / 1000) : 0;
    ultimo = ms;
    desenhar(ms / 1000, dt);
  }

  function parar() {
    rodando = false;
    if (cv) { cv.remove(); cv = null; ctx = null; }
    document.documentElement.classList.remove("com-festa");
    tema = null; nomeTema = "";
  }

  function aplicar() {
    var forcar = null;
    try { forcar = new URLSearchParams(location.search).get("festa"); } catch (e) { /* sem URL */ }
    var hoje = isoDe(new Date()), esc = forcar && TEMAS[forcar] ? { tema: forcar } : escolher(hoje);
    if (!esc) { parar(); return; }
    if (esc.tema === nomeTema && cv) return;
    parar();
    nomeTema = esc.tema; tema = TEMAS[esc.tema];
    quieto = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    cv = document.createElement("canvas");
    cv.className = "festa-tela"; cv.setAttribute("aria-hidden", "true");
    cv.dataset.tema = nomeTema; cv.title = "";
    document.body.appendChild(cv);
    ctx = cv.getContext("2d");
    document.documentElement.classList.add("com-festa");
    redimensionar();
    if (!quieto) { rodando = true; ultimo = 0; requestAnimationFrame(quadro); }
  }

  addEventListener("resize", redimensionar);
  // vira o dia/mês com o app aberto: confere o tema de novo a cada 10 minutos
  setInterval(aplicar, 10 * 60 * 1000);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", aplicar); else aplicar();

  window.Festa = { aplicar: aplicar, escolher: escolher, temas: Object.keys(TEMAS), atual: function () { return nomeTema; } };
})();
