// Clima das datas comemorativas: um visual por mês, pela data daquele mês (fogos no
// Ano Novo, confete no Carnaval, folhas no outono, ovinhos na Páscoa, bandeirinhas
// na Festa Junina, pipas em agosto, balões no Dia das Crianças, neve no Natal...).
// Partículas bem suaves caem num <canvas> fixo que não recebe toques, e um enfeite
// pequeno aparece só no quadradinho do mês em que estamos (enfeiteHtml).
// Para testar outro mês: ?festa=6 (número do mês) ou ?festa=natal.
(function () {
  "use strict";

  var C = {
    natal: ["#FF4D5E", "#FFD45C", "#2EE59D", "#38B6FF", "#FF8AC0"],
    ouro: ["#FFD45C", "#FFF3C4", "#FFFFFF", "#E8C873"],
    carnaval: ["#FF2E92", "#FFD45C", "#00E5FF", "#2EE59D", "#A66BFF", "#FF8A3D"],
    outono: ["#FF8A3D", "#FFC233", "#E0603A", "#C9A227"],
    pastel: ["#FFB3C7", "#FFE59A", "#B8F2D0", "#B9D8FF", "#D9C2FF"],
    trabalho: ["#FFA726", "#FFD45C", "#9AA8B4"],
    junina: ["#FF4D5E", "#FFD45C", "#2EE59D", "#38B6FF", "#FF8A3D", "#FF8AC0"],
    fogueira: ["#FFB020", "#FF7A1A", "#FFD45C"],
    sp: ["#FFFFFF", "#E0283C", "#8C98A4"],
    pipa: ["#FF4D5E", "#FFD45C", "#38B6FF", "#2EE59D", "#A66BFF"],
    brasil: ["#00B347", "#FFDF00", "#2F6BFF"],
    cores: ["#FF5C6A", "#FFD45C", "#00C8E8", "#2EE59D", "#A66BFF"],
    ceu: ["#FFFFFF", "#9CC8FF", "#FFDF00"]
  };

  // um visual por mês, pela data comemorativa daquele mês: o que cai pela tela
  // (tipo, cores, densidade) e o enfeite do quadradinho do mês na linha dos meses
  var MESES = [
    { tema: "anonovo", titulo: "Ano Novo", part: [["fogo", C.ouro, 0.25], ["brilho", C.ouro, 0.5]], enf: "fogos", enfCores: C.ouro },
    { tema: "carnaval", titulo: "Carnaval", part: [["confete", C.carnaval, 1], ["serpentina", C.carnaval, 0.2]], enf: "confete", enfCores: C.carnaval },
    { tema: "outono", titulo: "Outono", part: [["folha", C.outono, 0.6]], enf: "folhas", enfCores: C.outono },
    { tema: "pascoa", titulo: "Páscoa", part: [["ovo", C.pastel, 0.45]], enf: "ovos", enfCores: C.pastel },
    { tema: "trabalho", titulo: "Dia do Trabalho", part: [["engrenagem", C.trabalho, 0.35]], enf: "engrenagens", enfCores: C.trabalho },
    { tema: "junina", titulo: "Festa Junina", part: [["junina", C.junina, 0.5], ["faisca", C.fogueira, 0.4]], enf: "bandeirinhas", enfCores: C.junina },
    { tema: "novejulho", titulo: "9 de Julho", part: [["confete", C.sp, 0.5], ["brilho", ["#FFFFFF", "#E0283C"], 0.3]], enf: "sp", enfCores: C.sp },
    { tema: "agosto", titulo: "Ventos de agosto", part: [["pipa", C.pipa, 0.22]], enf: "pipas", enfCores: C.pipa },
    { tema: "independencia", titulo: "Independência do Brasil", part: [["confete", C.brasil, 0.6], ["brilho", ["#FFFFFF", "#FFDF00"], 0.3]], enf: "brasil", enfCores: C.brasil },
    { tema: "criancas", titulo: "Dia das Crianças", part: [["balao", C.cores, 0.35], ["confete", C.cores, 0.25]], enf: "baloes", enfCores: C.cores },
    { tema: "republica", titulo: "Proclamação da República", part: [["brilho", C.ceu, 0.8]], enf: "estrelas", enfCores: C.ceu },
    { tema: "natal", titulo: "Natal", part: [["neve", ["#FFFFFF"], 1]], enf: "luzes", enfCores: C.natal }
  ];
  var TEMAS = {};
  MESES.forEach(function (m, i) { m.mes = i; TEMAS[m.tema] = m; });

  // para testar: ?festa=natal (nome do tema) ou ?festa=6 (número do mês)
  function forcado() {
    var f = null;
    try { f = new URLSearchParams(location.search).get("festa"); } catch (e) { /* sem URL */ }
    if (!f) return null;
    if (TEMAS[f]) return TEMAS[f];
    return MESES[+f - 1] || null;
  }

  // o visual de agora: o do mês de hoje
  function temaAgora() { return forcado() || MESES[new Date().getMonth()]; }

  // enfeite pequeno em cima do quadradinho do mês: só no mês em que estamos
  function enfeiteHtml(ano, mi) {
    var hoje = new Date();
    if (ano !== hoje.getFullYear() || mi !== hoje.getMonth()) return '<span class="la-enfeite vazio" aria-hidden="true"></span>';
    var t = temaAgora(), cores = t.enfCores, n = cores.length, passo = 10, d = "", fio = "";
    var unico = t.enf === "sp" || t.enf === "brasil";
    if (unico) { n = 1; passo = 13; }
    var larg = passo * n, id = "enf" + ano + "_" + mi;
    for (var k = 0; k < n; k++) {
      var x = k * passo + passo / 2, c = cores[k];
      switch (t.enf) {
        case "luzes": d += '<rect x="' + (x - 0.9) + '" y="1.6" width="1.8" height="1.4" fill="#7C8A96"/><ellipse cx="' + x + '" cy="5.2" rx="2" ry="2.6" fill="' + c + '"/>'; break;
        case "bandeirinhas": d += '<path d="M' + (x - 3.2) + ' 1.4 H' + (x + 3.2) + ' V8 L' + x + ' 6 L' + (x - 3.2) + ' 8 Z" fill="' + c + '"/>'; break;
        case "estrelas": d += '<path d="M' + x + ' 1 L' + (x + 1.1) + ' 3.6 L' + (x + 3.6) + ' 3.8 L' + (x + 1.7) + ' 5.4 L' + (x + 2.3) + ' 8 L' + x + ' 6.6 L' + (x - 2.3) + ' 8 L' + (x - 1.7) + ' 5.4 L' + (x - 3.6) + ' 3.8 L' + (x - 1.1) + ' 3.6 Z" fill="' + c + '"/>'; break;
        case "folhas": d += '<path d="M' + x + ' 1 Q' + (x + 3.4) + ' 4.5 ' + x + ' 8 Q' + (x - 3.4) + ' 4.5 ' + x + ' 1 Z" transform="rotate(' + (k % 2 ? 30 : -30) + ' ' + x + ' 4.5)" fill="' + c + '"/>'; break;
        case "fogos":
          for (var r = 0; r < 8; r++) { var an = r * Math.PI / 4, cx = Math.cos(an), sy = Math.sin(an); d += '<line x1="' + (x + cx * 1.3).toFixed(2) + '" y1="' + (4.5 + sy * 1.3).toFixed(2) + '" x2="' + (x + cx * 3.8).toFixed(2) + '" y2="' + (4.5 + sy * 3.8).toFixed(2) + '" stroke="' + c + '" stroke-width=".9" stroke-linecap="round"/>'; }
          break;
        case "confete": d += k % 2 ? '<rect x="' + (x - 1) + '" y="2" width="2" height="4" transform="rotate(35 ' + x + ' 4)" fill="' + c + '"/>' : '<circle cx="' + x + '" cy="' + (k % 4 ? 6 : 3.4) + '" r="1.6" fill="' + c + '"/>'; break;
        case "ovos": d += '<path d="M' + x + ' 1 C' + (x + 3) + ' 1 ' + (x + 3) + ' 8 ' + x + ' 8 C' + (x - 3) + ' 8 ' + (x - 3) + ' 1 ' + x + ' 1 Z" fill="' + c + '"/><path d="M' + (x - 2.4) + ' 5 l1.2 -1 1.2 1 1.2 -1 1.2 1" stroke="#fff" stroke-width=".7" fill="none" opacity=".9"/>'; break;
        case "engrenagens": d += '<circle cx="' + x + '" cy="4.5" r="3.1" fill="none" stroke="' + c + '" stroke-width="1.4" stroke-dasharray="1.2 1.2"/><path fill-rule="evenodd" fill="' + c + '" d="M' + (x - 2.3) + ' 4.5 a2.3 2.3 0 1 0 4.6 0 a2.3 2.3 0 1 0 -4.6 0 Z M' + (x - 0.9) + ' 4.5 a.9 .9 0 1 0 1.8 0 a.9 .9 0 1 0 -1.8 0 Z"/>'; break;
        case "pipas": d += '<path d="M' + x + ' 0.6 L' + (x + 2.6) + ' 3.4 L' + x + ' 6.6 L' + (x - 2.6) + ' 3.4 Z" fill="' + c + '"/><path d="M' + x + ' 6.6 q1 1 0 1.6 t0 1" stroke="' + c + '" stroke-width=".6" fill="none"/>'; break;
        case "baloes": d += '<ellipse cx="' + x + '" cy="3.4" rx="2.3" ry="2.8" fill="' + c + '"/><path d="M' + x + ' 6.2 q.8 1.2 0 2.6" stroke="#9AA8B4" stroke-width=".5" fill="none"/>'; break;
        case "sp": d += '<g transform="translate(' + (x - 5) + ' 1)"><rect width="10" height="7" rx=".6" fill="#FFFFFF"/><rect y="1.4" width="10" height="1.4" fill="#1F2933"/><rect y="4.2" width="10" height="1.4" fill="#1F2933"/><rect width="4" height="3.4" fill="#E0283C"/><circle cx="2" cy="1.7" r="1" fill="#fff"/></g>'; break;
        case "brasil": d += '<g transform="translate(' + (x - 5) + ' 1)"><rect width="10" height="7" rx=".6" fill="#00B347"/><path d="M5 .8 L9.2 3.5 L5 6.2 L.8 3.5 Z" fill="#FFDF00"/><circle cx="5" cy="3.5" r="1.6" fill="#2F6BFF"/></g>'; break;
      }
    }
    if (t.enf === "luzes" || t.enf === "bandeirinhas") fio = '<path d="M0 1.4 Q' + (larg / 2) + ' 2.6 ' + larg + ' 1.4" stroke="#9AA8B4" stroke-width=".6" fill="none" opacity=".7"/>';
    if (unico) return '<span class="la-enfeite la-enf-' + t.enf + '" aria-hidden="true" title="' + t.titulo + '"><svg width="100%" height="9" viewBox="0 0 13 9" preserveAspectRatio="xMidYMid meet">' + d + '</svg></span>';
    return '<span class="la-enfeite la-enf-' + t.enf + '" aria-hidden="true" title="' + t.titulo + '"><svg width="100%" height="9"><defs><pattern id="' + id + '" width="' + larg + '" height="9" patternUnits="userSpaceOnUse">' + fio + d + '</pattern></defs><rect width="100%" height="9" fill="url(#' + id + ')"/></svg></span>';
  }

  // ---------- desenho ----------
  var cv = null, ctx = null, tema = null, nomeTema = "", parts = [], W = 0, H = 0, dpr = 1, ultimo = 0, rodando = false, quieto = false;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pega(arr) { return arr[(Math.random() * arr.length) | 0]; }

  function nova(tipo, cores, espalhar) {
    var p = { tipo: tipo, cor: pega(cores), x: rnd(0, W), y: espalhar ? rnd(-20, H) : rnd(-40, -10), fase: rnd(0, 6.28), rot: rnd(0, 6.28) };
    if (tipo === "neve") { p.r = rnd(0.9, 2.4); p.vy = rnd(12, 26); p.vx = rnd(-4, 4); p.a = rnd(0.25, 0.6); }
    else if (tipo === "confete") { p.r = rnd(2.5, 4.5); p.vy = rnd(22, 42); p.vx = rnd(-8, 8); p.vr = rnd(-2, 2); p.a = rnd(0.35, 0.6); }
    else if (tipo === "serpentina") { p.r = rnd(10, 16); p.vy = rnd(18, 28); p.vx = rnd(-5, 5); p.vr = rnd(-1, 1); p.a = 0.55; }
    else if (tipo === "petala") { p.r = rnd(3, 5); p.vy = rnd(16, 28); p.vx = rnd(-10, 10); p.vr = rnd(-1.2, 1.2); p.a = rnd(0.45, 0.75); }
    else if (tipo === "brilho") { p.r = rnd(1, 2.4); p.vy = rnd(3, 8); p.vx = rnd(-2, 2); p.a = 0; p.vida = rnd(0, 1); p.vel = rnd(0.15, 0.35); if (!espalhar) p.y = rnd(0, H); }
    else if (tipo === "bandeira") { p.r = rnd(4, 6); p.vy = rnd(16, 30); p.vx = rnd(-6, 6); p.vr = rnd(-1.2, 1.2); p.a = rnd(0.4, 0.65); }
    else if (tipo === "folha") { p.r = rnd(4, 6.5); p.vy = rnd(14, 24); p.vx = rnd(-12, 12); p.vr = rnd(-1.5, 1.5); p.a = rnd(0.45, 0.75); }
    else if (tipo === "ovo") { p.r = rnd(4.5, 7); p.vy = rnd(14, 24); p.vx = rnd(-5, 5); p.vr = rnd(-0.8, 0.8); p.a = rnd(0.5, 0.75); }
    else if (tipo === "engrenagem") { p.r = rnd(4, 7); p.vy = rnd(12, 22); p.vx = rnd(-4, 4); p.vr = rnd(-1.2, 1.2) || 0.6; p.a = rnd(0.35, 0.6); }
    else if (tipo === "junina") { p.r = rnd(4, 6); p.vy = rnd(16, 28); p.vx = rnd(-6, 6); p.vr = rnd(-1, 1); p.a = rnd(0.45, 0.7); }
    else if (tipo === "pipa") { p.r = rnd(6, 9); p.vy = rnd(8, 14); p.vx = rnd(6, 14); p.vr = 0; p.a = rnd(0.45, 0.65); p.x = espalhar ? rnd(0, W) : rnd(-60, W * 0.6); }
    else if (tipo === "fogo") { p.r = rnd(14, 26); p.vy = 0; p.vx = 0; p.y = rnd(H * 0.08, H * 0.6); p.vida = espalhar ? rnd(-2, 1) : rnd(-2.5, -0.3); p.vel = rnd(0.45, 0.65); p.a = 0.7; }
    else if (tipo === "faisca") { p.r = rnd(0.8, 1.8); p.vy = -rnd(16, 30); p.vx = rnd(-4, 4); p.a = rnd(0.4, 0.8); p.y = espalhar ? rnd(H * 0.4, H + 20) : H + rnd(5, 30); }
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

  function desenharPart(p, dt, t) {
    if (dt) {
      p.y += p.vy * dt; p.x += (p.vx + Math.sin(t * 0.8 + p.fase) * 6) * dt; p.rot += (p.vr || 0) * dt;
      if (p.tipo === "brilho" || p.tipo === "fogo") { p.vida += p.vel * dt; if (p.vida > 1) { Object.assign(p, nova(p.tipo, p.cores, false), { cores: p.cores }); } }
      var sobe = p.tipo === "balao" || p.tipo === "faisca";
      if (p.tipo === "faisca" && p.y < H * 0.35) p.a -= 0.5 * dt;
      if (p.y > H + 30 || (sobe && (p.y < -40 || p.a <= 0)) || p.x < -60 || p.x > W + 60) Object.assign(p, nova(p.tipo, p.cores, false), { cores: p.cores });
    }
    ctx.fillStyle = p.cor; ctx.strokeStyle = p.cor;
    if (p.tipo === "neve") { ctx.globalAlpha = p.a; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.29); ctx.fill(); }
    else if (p.tipo === "brilho") { ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, p.vida)) * 0.8; estrela(p.x, p.y, p.r * 1.8); }
    else if (p.tipo === "faisca") { ctx.globalAlpha = Math.max(0, p.a); ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.29); ctx.fill(); }
    else if (p.tipo === "fogo") {
      if (p.vida > 0) {
        var v = p.vida, raio = p.r * (1 - Math.pow(1 - v, 3));
        ctx.globalAlpha = p.a * (1 - v);
        for (var k = 0; k < 12; k++) { var an = k * Math.PI / 6 + p.fase; ctx.beginPath(); ctx.arc(p.x + Math.cos(an) * raio, p.y + Math.sin(an) * raio + v * v * 6, 1.3, 0, 6.29); ctx.fill(); }
      }
    }
    else if (p.tipo === "balao") {
      ctx.globalAlpha = p.a; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * 0.85, p.r, 0, 0, 6.29); ctx.fill();
      ctx.globalAlpha = p.a * 0.6; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(p.x, p.y + p.r); ctx.quadraticCurveTo(p.x + 3, p.y + p.r + 8, p.x - 1, p.y + p.r + 16); ctx.stroke();
    } else {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.a;
      if (p.tipo === "confete") { ctx.scale(1, Math.cos(t * 3 + p.fase)); ctx.fillRect(-p.r / 2, -p.r, p.r, p.r * 2); }
      else if (p.tipo === "bandeira") { ctx.scale(Math.cos(t * 1.6 + p.fase), 1); ctx.beginPath(); ctx.moveTo(-p.r, -p.r * 0.7); ctx.lineTo(p.r, -p.r * 0.7); ctx.lineTo(0, p.r); ctx.closePath(); ctx.fill(); }
      else if (p.tipo === "petala") { ctx.beginPath(); ctx.ellipse(0, 0, p.r * 0.6, p.r, 0, 0, 6.29); ctx.fill(); }
      else if (p.tipo === "folha") {
        ctx.scale(Math.cos(t * 1.2 + p.fase) * 0.4 + 0.7, 1);
        ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.quadraticCurveTo(p.r * 0.9, 0, 0, p.r); ctx.quadraticCurveTo(-p.r * 0.9, 0, 0, -p.r); ctx.fill();
        ctx.globalAlpha = p.a * 0.5; ctx.strokeStyle = "#5A3A1A"; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.lineTo(0, p.r + 2); ctx.stroke();
      }
      else if (p.tipo === "ovo") {
        var r = p.r; ctx.beginPath(); ctx.moveTo(0, -r); ctx.bezierCurveTo(r * 0.85, -r, r * 0.85, r * 0.9, 0, r * 0.9); ctx.bezierCurveTo(-r * 0.85, r * 0.9, -r * 0.85, -r, 0, -r); ctx.fill();
        ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 0.9; ctx.globalAlpha = p.a * 0.9; ctx.beginPath();
        for (var z = 0; z <= 6; z++) ctx.lineTo(-r * 0.6 + z * r * 0.2, (z % 2 ? -1 : 1) * r * 0.12 + r * 0.05);
        ctx.stroke();
      }
      else if (p.tipo === "engrenagem") {
        var g = p.r; ctx.beginPath();
        for (var q = 0; q < 16; q++) { var aq = q * Math.PI / 8, rq = (q % 4 < 2) ? g : g * 0.75; ctx.lineTo(Math.cos(aq) * rq, Math.sin(aq) * rq); }
        ctx.closePath(); ctx.arc(0, 0, g * 0.32, 0, 6.29, true); ctx.fill("evenodd");
      }
      else if (p.tipo === "junina") {
        ctx.scale(Math.cos(t * 1.6 + p.fase), 1);
        var w = p.r * 0.75, h = p.r; ctx.beginPath(); ctx.moveTo(-w, -h); ctx.lineTo(w, -h); ctx.lineTo(w, h); ctx.lineTo(0, h * 0.45); ctx.lineTo(-w, h); ctx.closePath(); ctx.fill();
      }
      else if (p.tipo === "pipa") {
        var pr = p.r; ctx.rotate(Math.sin(t * 1.3 + p.fase) * 0.25);
        ctx.beginPath(); ctx.moveTo(0, -pr); ctx.lineTo(pr * 0.7, 0); ctx.lineTo(0, pr * 1.25); ctx.lineTo(-pr * 0.7, 0); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = p.a * 0.5; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(0, -pr); ctx.lineTo(0, pr * 1.25); ctx.moveTo(-pr * 0.7, 0); ctx.lineTo(pr * 0.7, 0); ctx.stroke();
        ctx.strokeStyle = p.cor; ctx.globalAlpha = p.a * 0.8; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(0, pr * 1.25);
        for (var u = 1; u <= 4; u++) ctx.quadraticCurveTo((u % 2 ? 4 : -4) + Math.sin(t * 3 + u) * 2, pr * 1.25 + u * 5 - 2.5, 0, pr * 1.25 + u * 5);
        ctx.stroke();
      }
      else if (p.tipo === "serpentina") { ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.bezierCurveTo(6, -p.r / 3, -6, p.r / 3, 0, p.r); ctx.stroke(); }
      ctx.restore();
    }
  }

  function desenhar(t, dt) {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < parts.length; i++) desenharPart(parts[i], dt, t);
    ctx.globalAlpha = 1;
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
    tema = null; nomeTema = "";
  }

  function aplicar() {
    var esc = temaAgora();
    if (esc.tema === nomeTema && cv) return;
    parar();
    nomeTema = esc.tema; tema = esc;
    quieto = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    cv = document.createElement("canvas");
    cv.className = "festa-tela"; cv.setAttribute("aria-hidden", "true");
    cv.dataset.tema = nomeTema; cv.title = "";
    document.body.appendChild(cv);
    ctx = cv.getContext("2d");
    redimensionar();
    if (!quieto) { rodando = true; ultimo = 0; requestAnimationFrame(quadro); }
  }

  addEventListener("resize", redimensionar);
  // vira o dia/mês com o app aberto: confere o tema de novo a cada 10 minutos
  setInterval(aplicar, 10 * 60 * 1000);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", aplicar); else aplicar();

  window.Festa = { aplicar: aplicar, enfeiteHtml: enfeiteHtml, meses: MESES.map(function (m) { return m.titulo; }), temas: Object.keys(TEMAS), atual: function () { return nomeTema; } };
})();
