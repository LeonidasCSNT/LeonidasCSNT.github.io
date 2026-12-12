(() => {
  "use strict";

  const $ = (seletor) => document.querySelector(seletor);

  function criar(tag, texto, classe) {
    const el = document.createElement(tag);
    if (texto) el.textContent = texto;
    if (classe) el.className = classe;
    return el;
  }

  function criarLink(texto, href) {
    const a = criar("a", texto);
    a.href = href;
    return a;
  }

  const ehLink = (valor) => /^https?:\/\//.test(valor || "");

  /* ---------- Conta da mesa ---------- */

  // Valores em centavos. No exemplo, representam dados já preparados em Python.
  const ITENS = [
    ["Pizza grande", 6200],
    ["Jarra de suco", 2400],
    ["Pudim", 1400]
  ];
  const MAX_PESSOAS = 12;

  const ligadas = { html: true, css: true, js: true, python: true };
  let pessoas = 3;

  const reais = (centavos) =>
    (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  function textoDivisao(total, n) {
    const base = Math.floor(total / n);
    const sobra = total % n; // centavos distribuídos, um por pessoa
    if (n === 1) return `1 paga ${reais(total)}`;
    if (sobra === 0) return `Cada pessoa paga ${reais(base)}`;
    const verbo = (q) => (q === 1 ? "paga" : "pagam");
    return `${sobra} ${verbo(sobra)} ${reais(base + 1)} e ${n - sobra} ${verbo(n - sobra)} ${reais(base)}`;
  }

  function textoEstado() {
    if (!ligadas.html) return "Sem HTML, não há nada na página para estilizar, clicar ou preencher.";
    const faltas = [];
    if (!ligadas.css) faltas.push("Sem CSS, tudo funciona, mas com a aparência padrão do navegador.");
    if (!ligadas.js) faltas.push("Sem JavaScript, os botões não respondem e a divisão não é calculada.");
    if (!ligadas.python) faltas.push("Sem os dados do Python, a conta chega vazia.");
    return faltas.join(" ") || "Todas as camadas ligadas. Mude o número de pessoas.";
  }

  function desenharConta() {
    const itens = ligadas.python ? ITENS : [];
    const total = itens.reduce((soma, [, valor]) => soma + valor, 0);

    $("#conta").hidden = !ligadas.html;
    $("#conta").classList.toggle("com-css", ligadas.css);

    $("#itens").replaceChildren(...itens.map(([nome, valor]) => {
      const tr = criar("tr");
      const th = criar("th", nome);
      th.scope = "row";
      tr.append(th, criar("td", reais(valor)));
      return tr;
    }));
    $("#total").textContent = reais(total);
    $("#pessoas").textContent = pessoas === 1 ? "1 pessoa" : `${pessoas} pessoas`;

    let resultado = "Divisão não calculada";
    if (ligadas.js) resultado = total ? textoDivisao(total, pessoas) : "Nada para dividir";
    $("#resultado").textContent = resultado;

    const estado = textoEstado();
    if ($("#estado").textContent !== estado) $("#estado").textContent = estado;
  }

  function mudarPessoas(delta) {
    if (!ligadas.js) return;
    pessoas = Math.min(MAX_PESSOAS, Math.max(1, pessoas + delta));
    desenharConta();
  }

  $("#menos").addEventListener("click", () => mudarPessoas(-1));
  $("#mais").addEventListener("click", () => mudarPessoas(1));

  document.querySelectorAll("[data-camada]").forEach((caixa) => {
    // O navegador pode restaurar caixas desmarcadas ao recarregar a página.
    ligadas[caixa.dataset.camada] = caixa.checked;
    caixa.addEventListener("change", () => {
      ligadas[caixa.dataset.camada] = caixa.checked;
      desenharConta();
    });
  });
  desenharConta();

  /* ---------- Conteúdo de dados.js ---------- */

  const pendencias = [];

  for (const [curso, nome] of [["analise", "Análise e Desenvolvimento de Sistemas"]]) {
    const { instituicao, periodo } = DADOS.formacao[curso];
    const texto = [instituicao, periodo].filter(Boolean).join(", ");
    if (texto) {
      const p = $(`[data-curso="${curso}"] .curso-dados`);
      p.textContent = texto;
      p.hidden = false;
    }
    if (!instituicao || !periodo) pendencias.push(`Instituição e período de ${nome}`);
  }

  for (const projeto of DADOS.projetos) {
    const artigo = criar("article", "", "projeto");
    const corpo = criar("div");
    corpo.append(criar("p", projeto.descricao));

    const tecnologias = criar("ul", "", "tecnologias");
    tecnologias.setAttribute("aria-label", "Tecnologias");
    tecnologias.append(...projeto.tecnologias.map((t) => criar("li", t)));
    corpo.append(tecnologias);

    const links = criar("p", "", "links");
    for (const [texto, url] of [["Ver o código", projeto.codigo], ["Abrir o projeto", projeto.site]]) {
      if (!ehLink(url)) continue;
      const a = criarLink(texto, url);
      a.setAttribute("aria-label", `${texto}: ${projeto.nome}`);
      links.append(a);
    }
    if (links.children.length) corpo.append(links);

    artigo.append(criar("h3", projeto.nome), corpo);
    $("#lista-projetos").append(artigo);
  }
  if (DADOS.projetos.length < 2) pendencias.push("Seus outros projetos");

  const { email, github, linkedin } = DADOS.contatos;
  const contatos = [];
  if (email) contatos.push(criarLink(email, `mailto:${email}`));
  if (ehLink(github)) contatos.push(criarLink("GitHub", github));
  if (ehLink(linkedin)) contatos.push(criarLink("LinkedIn", linkedin));

  if (contatos.length) {
    $("#lista-contatos").append(...contatos.map((a) => {
      const li = criar("li");
      li.append(a);
      return li;
    }));
    $("#contato").hidden = false;
    $("[data-link-contato]").hidden = false;
  } else {
    pendencias.push("Ao menos um contato (a seção Contato fica oculta até lá)");
  }

  const local = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  if (local && pendencias.length) {
    $("#pendencias ul").append(...pendencias.map((p) => criar("li", p)));
    $("#pendencias").hidden = false;
  }
})();
