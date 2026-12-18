/* =========================================================================
 * Feriados, pontos facultativos e recessos do calendário "Feriados" do
 * Google Agenda (nacionais, estaduais/municipais de SP e forenses do TJSP).
 * A permissão do app no Google só alcança a agenda que ele mesmo criou, por
 * isso a lista fica aqui. Anos que não estão na lista caem nos feriados
 * nacionais calculados (F.feriadosNacionais).
 *   [início, fim (inclusive, opcional), "Tipo – Nome"]
 * ========================================================================= */
(function () {
  "use strict";
  var LISTA = {
    2026: [
      ["2026-01-01", "", "Feriado – Confraternização Universal"],
      ["2026-01-01", "2026-01-06", "Recesso – Recesso Forense (20/12 a 06/01)"],
      ["2026-01-25", "", "Feriado – Aniversário da Cidade de São Paulo"],
      ["2026-02-16", "", "Ponto Facultativo – Carnaval"],
      ["2026-02-17", "", "Ponto Facultativo – Carnaval"],
      ["2026-02-18", "", "Ponto Facultativo até 12h – Quarta-feira de Cinzas"],
      ["2026-04-02", "", "Feriado – Endoenças (Quinta-feira Santa)"],
      ["2026-04-03", "", "Feriado – Sexta-feira Santa (Paixão de Cristo)"],
      ["2026-04-20", "", "Ponto Facultativo – Véspera do feriado de Tiradentes"],
      ["2026-04-21", "", "Feriado – Tiradentes"],
      ["2026-05-01", "", "Feriado – Dia do Trabalho"],
      ["2026-06-04", "", "Ponto Facultativo – Corpus Christi"],
      ["2026-06-05", "", "Ponto Facultativo – Emenda de Corpus Christi"],
      ["2026-07-09", "", "Feriado – Revolução Constitucionalista"],
      ["2026-07-10", "", "Ponto Facultativo – Emenda de 9 de Julho"],
      ["2026-09-07", "", "Feriado – Independência do Brasil"],
      ["2026-10-12", "", "Feriado – Nossa Senhora Aparecida"],
      ["2026-10-30", "", "Ponto Facultativo – Dia do Servidor Público"],
      ["2026-11-02", "", "Feriado – Finados"],
      ["2026-11-15", "", "Feriado – Proclamação da República"],
      ["2026-11-20", "", "Feriado – Dia Nacional de Zumbi e da Consciência Negra"],
      ["2026-12-07", "", "Ponto Facultativo – Emenda do Dia da Justiça"],
      ["2026-12-08", "", "Feriado – Dia da Justiça"],
      ["2026-12-20", "2026-12-31", "Recesso – Recesso Forense (20/12 a 06/01)"],
      ["2026-12-21", "2026-12-25", "Recesso – Natal (21/12 a 25/12)"],
      ["2026-12-24", "", "Ponto Facultativo – Véspera do Natal"],
      ["2026-12-25", "", "Feriado – Natal"],
      ["2026-12-28", "2026-12-31", "Recesso – Ano Novo (28/12 a 01/01)"],
      ["2026-12-31", "", "Ponto Facultativo – Véspera do Ano Novo"]
    ],
    2027: [
      ["2027-01-01", "", "Feriado – Confraternização Universal"],
      ["2027-01-01", "2027-01-06", "Recesso – Recesso Forense (20/12 a 06/01)"],
      ["2027-01-01", "", "Recesso – Ano Novo (28/12 a 01/01)"],
      ["2027-01-25", "", "Feriado – Aniversário da Cidade de São Paulo"],
      ["2027-02-08", "", "Ponto Facultativo – Carnaval"],
      ["2027-02-09", "", "Ponto Facultativo – Carnaval"],
      ["2027-02-10", "", "Ponto Facultativo até 12h – Quarta-feira de Cinzas"],
      ["2027-03-25", "", "Feriado – Endoenças (Quinta-feira Santa)"],
      ["2027-03-26", "", "Feriado – Sexta-feira Santa (Paixão de Cristo)"],
      ["2027-04-21", "", "Feriado – Tiradentes"],
      ["2027-05-01", "", "Feriado – Dia do Trabalho"],
      ["2027-05-27", "", "Ponto Facultativo – Corpus Christi"],
      ["2027-07-09", "", "Feriado – Revolução Constitucionalista"],
      ["2027-09-07", "", "Feriado – Independência do Brasil"],
      ["2027-10-12", "", "Feriado – Nossa Senhora Aparecida"],
      ["2027-10-28", "", "Ponto Facultativo – Dia do Servidor Público"],
      ["2027-11-02", "", "Feriado – Finados"],
      ["2027-11-15", "", "Feriado – Proclamação da República"],
      ["2027-11-20", "", "Feriado – Dia Nacional de Zumbi e da Consciência Negra"],
      ["2027-12-08", "", "Feriado – Dia da Justiça"],
      ["2027-12-20", "2027-12-31", "Recesso – Recesso Forense (20/12 a 06/01)"],
      ["2027-12-24", "", "Ponto Facultativo – Véspera do Natal"],
      ["2027-12-25", "", "Feriado – Natal"],
      ["2027-12-31", "", "Ponto Facultativo – Véspera do Ano Novo"]
    ]
  };

  // do que se trata cada data (resumo da descrição do evento na agenda)
  var DEC = " (Decreto estadual nº 70.273/2025).", COMP = "Sujeito a compensação de horas";
  var PADRAO = "Data padrão do calendário (TJSP/Defensoria); confirmar no decreto do ano.";
  var NAC = "Feriado nacional (Lei nº 662/1949).";
  var DESC = {
    "Confraternização Universal": NAC, "Tiradentes": NAC, "Dia do Trabalho": NAC, "Independência do Brasil": NAC,
    "Finados": NAC, "Proclamação da República": NAC, "Natal": NAC,
    "Recesso Forense (20/12 a 06/01)": "Recesso forense de 20/12 a 06/01 (Lei nº 5.010/1966, art. 62, I; Resolução CNJ nº 244/2016). Calendário do TJSP, seguido pela Defensoria Pública de SP.",
    "Aniversário da Cidade de São Paulo": "Feriado municipal na Capital (Lei municipal nº 14.485/2007).",
    "Carnaval": "Ponto facultativo nas repartições estaduais" + DEC,
    "Quarta-feira de Cinzas": "Ponto facultativo até às 12 horas" + DEC,
    "Endoenças (Quinta-feira Santa)": "Feriado forense (Lei nº 5.010/1966, art. 62, II). Calendário do TJSP, seguido pela Defensoria Pública de SP.",
    "Sexta-feira Santa (Paixão de Cristo)": "Feriado nacional (Lei nº 9.093/1995).",
    "Véspera do feriado de Tiradentes": COMP + DEC,
    "Corpus Christi": "Ponto facultativo nas repartições estaduais" + DEC,
    "Emenda de Corpus Christi": "Em seguida ao Corpus Christi. " + COMP + DEC,
    "Revolução Constitucionalista": "Feriado estadual de São Paulo (Lei estadual nº 9.497/1997).",
    "Emenda de 9 de Julho": "Em seguida ao feriado de 9 de Julho. " + COMP + DEC,
    "Nossa Senhora Aparecida": "Feriado nacional (Lei nº 6.802/1980).",
    "Dia do Servidor Público": "Ponto facultativo nas repartições estaduais" + DEC,
    "Dia Nacional de Zumbi e da Consciência Negra": "Feriado nacional (Lei nº 14.759/2023).",
    "Emenda do Dia da Justiça": "Emenda do Dia da Justiça (8 de dezembro). " + COMP + ". Calendário do TJSP, seguido pela Defensoria Pública de SP.",
    "Dia da Justiça": "Feriado forense (Lei nº 1.408/1951, art. 5º). Calendário do TJSP, seguido pela Defensoria Pública de SP.",
    "Natal (21/12 a 25/12)": "Recesso de fim de ano nas repartições públicas estaduais; compensar as horas de 21 a 23/12" + DEC,
    "Ano Novo (28/12 a 01/01)": "Recesso de fim de ano nas repartições públicas estaduais; compensar as horas de 28 a 30/12" + DEC,
    "Véspera do Natal": "Ponto facultativo nas repartições estaduais" + DEC,
    "Véspera do Ano Novo": "Ponto facultativo nas repartições estaduais" + DEC
  };
  function descricao(nome, tipo, ano) {
    if (tipo === "ponto" && ano > 2026 && nome !== "Emenda do Dia da Justiça") return PADRAO;
    return DESC[nome] || (tipo === "feriado" ? "Feriado." : "");
  }

  function tipoDe(titulo) {
    if (/^Feriado/i.test(titulo)) return "feriado";
    if (/^Recesso/i.test(titulo)) return "recesso";
    return "ponto";
  }

  // lista do ano: [{ inicio, fim, tipo, rotulo, nome }]
  function doAno(ano) {
    var base = LISTA[ano];
    if (!base && window.Financeiro && window.Financeiro.feriadosNacionais) {
      // fora da lista: só os nacionais calculados
      var nac = window.Financeiro.feriadosNacionais(ano), NOMES = {
        "01-01": "Confraternização Universal", "04-21": "Tiradentes", "05-01": "Dia do Trabalho",
        "09-07": "Independência do Brasil", "10-12": "Nossa Senhora Aparecida", "11-02": "Finados",
        "11-15": "Proclamação da República", "11-20": "Dia Nacional de Zumbi e da Consciência Negra", "12-25": "Natal"
      };
      base = Object.keys(nac).sort().map(function (d) { return [d, "", "Feriado – " + (NOMES[d.slice(5)] || "Sexta-feira Santa")]; });
    }
    return (base || []).map(function (r) {
      var partes = r[2].split(" – "), tipo = tipoDe(r[2]), nome = partes.slice(1).join(" – ") || partes[0];
      return { inicio: r[0], fim: r[1] || r[0], tipo: tipo, rotulo: partes[0], nome: nome, desc: descricao(nome, tipo, ano) };
    });
  }

  // emoji de cada feriado, para ver de cara do que se trata: vai no final do nome,
  // na lista embaixo do calendário do mês e no balão do dia. Procura por palavra,
  // porque os recessos juntados viram nomes como "Natal e Ano Novo".
  var EMOJIS = [
    [/forense|justi[çc]a/i, "⚖️"],
    [/natal/i, "🎄"],
    [/ano novo|confraterniza/i, "🎆"],
    [/anivers[áa]rio/i, "🎂"],
    [/carnaval/i, "🎭"],
    [/cinzas|endoen[çc]as|santa|paix[ãa]o/i, "✝️"],
    [/tiradentes/i, "📜"],
    [/trabalho/i, "👷"],
    [/corpus/i, "⛪"],
    [/constitucionalista|9 de julho/i, "⚔️"],
    [/independ/i, "💚💛"],
    [/aparecida/i, "🙏"],
    [/servidor/i, "🏛️"],
    [/finados/i, "🕯️"],
    [/rep[úu]blica/i, "⭐"],
    [/zumbi|consci[êe]ncia negra/i, "✊🏿"]
  ];
  function emoji(nome) {
    var achou = EMOJIS.find(function (e) { return e[0].test(String(nome || "")); });
    return achou ? achou[1] : "";
  }

  window.Feriados = { doAno: doAno, emoji: emoji };
})();
