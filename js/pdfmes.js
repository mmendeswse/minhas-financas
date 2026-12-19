/**
 * pdfmes.js
 * -----------------------------------------------------------------------
 * Gera um PDF simples (A4 em pé, fontes Helvetica do próprio PDF) sem
 * biblioteca externa e sem internet: usado para exportar o relatório do mês.
 *
 *   const doc = PdfMes.novo();
 *   doc.texto(x, y, "Olá", { tam: 12, negrito: true, cor: [0, 0, 0], alinha: "dir" });
 *   doc.linha(x1, y1, x2, y2, { cor: [.8, .8, .8], larg: .5 });
 *   doc.retangulo(x, y, l, a, { preench: [.95, .95, .95] });
 *   doc.novaPagina();
 *   const blob = doc.blob();
 *
 * Coordenadas em pontos, com y contado de CIMA para baixo (a conversão para
 * o sistema do PDF, que conta de baixo, é feita aqui). Acentos do português
 * vão pela codificação WinAnsi; caracteres fora dela (emojis) são omitidos.
 * -----------------------------------------------------------------------
 */
(function (global) {
  "use strict";

  var LARG = 595.28, ALT = 841.89;   // A4 em pontos

  // larguras (em milésimos do tamanho da fonte) da Helvetica para os caracteres
  // mais comuns em valores; o resto usa uma média. Serve para alinhar à direita.
  var LARG_HELV = { " ": 278, ",": 278, ".": 278, ":": 278, "-": 333, "+": 584, "$": 556, "%": 889, "R": 722, "/": 278, "(": 333, ")": 333, "·": 278 };
  for (var dg = 0; dg <= 9; dg++) LARG_HELV[String(dg)] = 556;

  // Unicode → byte WinAnsi (o que não estiver no Latin-1 nem aqui é omitido)
  var WIN = { "€": 0x80, "‚": 0x82, "„": 0x84, "…": 0x85, "‘": 0x91, "’": 0x92, "“": 0x93, "”": 0x94, "•": 0x95, "–": 0x96, "—": 0x97, "−": 0x2D };
  function bytesWin(txt) {
    var out = [];
    var s = String(txt == null ? "" : txt).normalize("NFC");
    for (var i = 0; i < s.length; i++) {
      var ch = s[i], c = s.charCodeAt(i);
      if (WIN[ch] != null) out.push(WIN[ch]);
      else if (c >= 32 && c <= 126) out.push(c);
      else if (c >= 160 && c <= 255) out.push(c);
      // emojis e outros símbolos: ficam de fora (pares substitutos inclusive)
    }
    return out;
  }
  // texto PDF entre parênteses, com \ ( ) escapados e bytes fora do ASCII em octal
  function strPdf(txt) {
    return "(" + bytesWin(txt).map(function (b) {
      if (b === 40 || b === 41 || b === 92) return "\\" + String.fromCharCode(b);
      if (b < 32 || b > 126) return "\\" + ("00" + b.toString(8)).slice(-3);
      return String.fromCharCode(b);
    }).join("") + ")";
  }
  function largura(txt, tam, negrito) {
    var t = 0, s = String(txt || "");
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      // média por tipo de letra: maiúsculas são bem mais largas que minúsculas
      t += LARG_HELV[ch] || (ch !== ch.toLowerCase() ? (negrito ? 740 : 700) : (negrito ? 580 : 530));
    }
    return t / 1000 * tam;
  }
  var n3 = function (v) { return (Math.round(v * 100) / 100).toString(); };
  var corPdf = function (c, op) { return c ? n3(c[0]) + " " + n3(c[1]) + " " + n3(c[2]) + " " + op : ""; };

  function novo() {
    var paginas = [[]];
    var atual = function () { return paginas[paginas.length - 1]; };
    var doc = {
      largura: LARG, altura: ALT,
      medir: largura,
      // corta o texto com reticências para caber na largura dada
      caber: function (txt, max, tam, negrito) {
        var s = String(txt || "");
        if (largura(s, tam, negrito) <= max) return s;
        while (s.length > 1 && largura(s + "…", tam, negrito) > max) s = s.slice(0, -1);
        return s.replace(/\s+$/, "") + "…";
      },
      texto: function (x, y, txt, o) {
        o = o || {};
        var tam = o.tam || 10, neg = !!o.negrito;
        var w = largura(txt, tam, neg);
        var xx = o.alinha === "dir" ? x - w : o.alinha === "centro" ? x - w / 2 : x;
        atual().push("BT " + corPdf(o.cor || [0.1, 0.12, 0.16], "rg") + " /" + (neg ? "F2" : "F1") + " " + tam + " Tf " +
          n3(xx) + " " + n3(ALT - y) + " Td " + strPdf(txt) + " Tj ET");
      },
      linha: function (x1, y1, x2, y2, o) {
        o = o || {};
        atual().push(corPdf(o.cor || [0.8, 0.82, 0.86], "RG") + " " + n3(o.larg || 0.5) + " w " + n3(x1) + " " + n3(ALT - y1) + " m " + n3(x2) + " " + n3(ALT - y2) + " l S");
      },
      retangulo: function (x, y, l, a, o) {
        o = o || {};
        atual().push(corPdf(o.preench || [0.95, 0.96, 0.97], "rg") + " " + n3(x) + " " + n3(ALT - y - a) + " " + n3(l) + " " + n3(a) + " re f");
      },
      novaPagina: function () { paginas.push([]); },
      paginas: function () { return paginas.length; },
      blob: function () {
        // objetos: 1 catálogo, 2 páginas, 3 e 4 fontes, depois (conteúdo, página) por página
        var objs = [];
        objs[1] = "<< /Type /Catalog /Pages 2 0 R >>";
        objs[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
        objs[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
        var kids = [];
        paginas.forEach(function (ops, i) {
          var nCont = 5 + i * 2, nPag = nCont + 1;
          var conteudo = ops.join("\n");
          objs[nCont] = "<< /Length " + conteudo.length + " >>\nstream\n" + conteudo + "\nendstream";
          objs[nPag] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + LARG + " " + ALT + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " + nCont + " 0 R >>";
          kids.push(nPag + " 0 R");
        });
        objs[2] = "<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + kids.length + " >>";
        // o conteúdo já é só ASCII (bytes acima de 126 foram para octal): tamanho = número de caracteres
        var saida = "%PDF-1.4\n", offsets = [];
        for (var k = 1; k < objs.length; k++) {
          offsets[k] = saida.length;
          saida += k + " 0 obj\n" + objs[k] + "\nendobj\n";
        }
        var xref = saida.length;
        saida += "xref\n0 " + objs.length + "\n0000000000 65535 f \n";
        for (var j = 1; j < objs.length; j++) saida += ("0000000000" + offsets[j]).slice(-10) + " 00000 n \n";
        saida += "trailer\n<< /Size " + objs.length + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";
        return new Blob([saida], { type: "application/pdf" });
      }
    };
    return doc;
  }

  global.PdfMes = { novo: novo };
})(window);
