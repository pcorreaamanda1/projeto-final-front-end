/* =========================================================
   main.js — Portfólio "Character Select" da Amanda
   Cada bloco segue o padrão: evento → lógica → mudança no DOM.
   Todo bloco confere se o elemento existe antes de usar (if).
   ========================================================= */

/* ---------- 1. Placar de resultados (números que sobem) ----------
   Cada número guarda o valor final em data-alvo. Quando o placar aparece
   na tela, o número sobe de 0 até o alvo em cerca de 1,5 segundo. */
const contagens = document.querySelectorAll(".contagem");
const poucoMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animarContagem(elemento) {
  const alvo = Number(elemento.dataset.alvo);
  const duracao = 1500; // milissegundos
  const inicio = performance.now();

  if (poucoMovimento) {
    elemento.textContent = alvo;
    return;
  }

  function passo(agora) {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    const suavizado = 1 - Math.pow(1 - progresso, 3); // desacelera no fim
    elemento.textContent = Math.round(alvo * suavizado);
    if (progresso < 1) {
      requestAnimationFrame(passo);
    }
  }
  requestAnimationFrame(passo);
}

if ("IntersectionObserver" in window) {
  const observadorPlacar = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        animarContagem(entrada.target);
        observadorPlacar.unobserve(entrada.target); // anima uma vez só
      }
    });
  }, { threshold: 0.6 });

  contagens.forEach((numero) => observadorPlacar.observe(numero));
} else {
  contagens.forEach((numero) => { numero.textContent = numero.dataset.alvo; });
}

/* ---------- 2. Seleção de personagem ----------
   Clicar em "Selecionar personagem" dá um "power-up" no palco,
   troca o aviso e leva a pessoa para a História.
   Clicar num slot bloqueado faz ele tremer e mostra uma dica. */
const palco = document.querySelector("#palco");
const avisoSelecao = document.querySelector("#aviso-selecao");
const btnSelecionar = document.querySelector("#btn-selecionar");
const dicaElenco = document.querySelector("#dica-elenco");
const slotsBloqueados = document.querySelectorAll(".elenco__slot.is-bloqueado");
const slotAmanda = document.querySelector('[data-slot="amanda"]');

const dicas = [
  "Bloqueado. Por enquanto, a única estrategista disponível é a Amanda.",
  "Essa personagem ainda não tem processos padronizados. Volte depois!",
  "Acesso negado: só quem opera melhor entra no elenco.",
];
let dicaAtual = 0;

function selecionarAmanda() {
  if (!palco || !avisoSelecao) return;

  // tira e põe a classe de novo para a animação rodar a cada clique
  palco.classList.remove("is-selecionada");
  void palco.offsetWidth; // força o navegador a "recalcular" e reiniciar a animação
  palco.classList.add("is-selecionada");
  avisoSelecao.textContent = "Personagem selecionada!";

  if (btnSelecionar) {
    btnSelecionar.textContent = "Amanda selecionada ✓";
  }

  // depois de um instante, rola até o Sobre
  const sobre = document.querySelector("#sobre");
  if (sobre) {
    setTimeout(() => sobre.scrollIntoView({ behavior: "smooth" }), 900);
  }
}

if (btnSelecionar) {
  btnSelecionar.addEventListener("click", selecionarAmanda);
}
if (slotAmanda) {
  slotAmanda.addEventListener("click", selecionarAmanda);
}

slotsBloqueados.forEach((slot) => {
  slot.addEventListener("click", () => {
    slot.classList.remove("is-tremendo");
    void slot.offsetWidth;
    slot.classList.add("is-tremendo");

    if (dicaElenco) {
      dicaElenco.textContent = dicas[dicaAtual];
      dicaAtual = (dicaAtual + 1) % dicas.length; // passa para a próxima dica
    }
  });
});

/* ---------- 3. "Ver todas as fases" (mostrar / esconder) ----------
   As fases mais antigas da linha do tempo começam escondidas. */
const btnFases = document.querySelector("#btn-fases");
const listaFases = document.querySelector(".fases");

if (btnFases && listaFases) {
  btnFases.addEventListener("click", () => {
    const aberta = listaFases.classList.toggle("is-aberta");
    btnFases.textContent = aberta ? "Ver menos fases" : "Ver todas as fases";
    btnFases.setAttribute("aria-expanded", aberta ? "true" : "false");
  });
}

/* ---------- 4. Abas das habilidades ----------
   Mostra o painel da aba clicada e esconde os outros. */
const botoesAba = document.querySelectorAll(".abas__botao");

function abrirAba(botaoClicado) {
  botoesAba.forEach((botao) => {
    const painel = document.querySelector("#" + botao.getAttribute("aria-controls"));
    const ativa = botao === botaoClicado;

    botao.classList.toggle("is-ativa", ativa);
    botao.setAttribute("aria-selected", ativa ? "true" : "false");
    botao.tabIndex = ativa ? 0 : -1;

    if (painel) {
      painel.hidden = !ativa;
    }
  });
}

botoesAba.forEach((botao, indice) => {
  botao.addEventListener("click", () => abrirAba(botao));

  // setas do teclado também trocam de aba (acessibilidade)
  botao.addEventListener("keydown", (evento) => {
    let proximo = null;
    if (evento.key === "ArrowRight") proximo = botoesAba[(indice + 1) % botoesAba.length];
    if (evento.key === "ArrowLeft") proximo = botoesAba[(indice - 1 + botoesAba.length) % botoesAba.length];
    if (proximo) {
      abrirAba(proximo);
      proximo.focus();
    }
  });
});

/* ---------- 5. Filtro dos cases ----------
   Mostra só os cards da categoria escolhida e atualiza a contagem. */
const botoesFiltro = document.querySelectorAll(".filtros__botao");
const colunasMissao = document.querySelectorAll(".missao-col");
const contagemMissoes = document.querySelector("#contagem-missoes");

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    const filtro = botao.dataset.filtro;
    let visiveis = 0;

    botoesFiltro.forEach((b) => {
      b.classList.toggle("is-ativo", b === botao);
      b.setAttribute("aria-pressed", b === botao ? "true" : "false");
    });

    colunasMissao.forEach((coluna) => {
      const mostrar = filtro === "todas" || coluna.dataset.categoria === filtro;
      coluna.classList.toggle("is-escondida", !mostrar);
      if (mostrar) visiveis++;
    });

    if (contagemMissoes) {
      contagemMissoes.textContent = visiveis + (visiveis === 1 ? " case na tela" : " cases na tela");
    }
  });
});

/* ---------- 6. Briefing dos cases (modal) ----------
   O modal é do Bootstrap, mas quem escolhe o conteúdo e abre é o meu JS,
   a partir do botão clicado. */
const briefings = {
  preenem: {
    titulo: "Pré-ENEM Social da UFES",
    status: "Rank S · Melhoria contínua · Bolsista extensionista",
    texto: "Diante da baixa frequência em 2025, implementei um processo de melhoria contínua: coleta e sistematização de informações, diagnóstico de gargalos, planejamento individualizado, monitoramento com ciclos de feedback e avaliação de indicadores. Em 2026, a frequência média de agosto cresceu 66,7% em relação a 2025, e 84,6% dos estudantes disseram se sentir valorizados.",
    extra: "O trabalho foi apresentado no I Congresso de Extensão Universitária do Espírito Santo.",
  },
  crosoften: {
    titulo: "50 projetos ao mesmo tempo",
    status: "Rank S · Gestão de portfólio · CroSoften (2024–2026)",
    texto: "Liderei mais de 100 produtos digitais e cheguei a gerenciar 50 projetos ativos ao mesmo tempo, sendo o elo entre squads multidisciplinares e clientes de grande visibilidade, do design ao desenvolvimento final.",
    extra: "Competências: alocação de recursos, acompanhamento de requisitos, gestão de stakeholders e gestão de crises.",
  },
  mychooice: {
    titulo: "Processos internos da Mychooice",
    status: "Rank A · Estruturação · Em andamento (2026)",
    texto: "Na linha de frente da operação, estruturo os processos internos que garantem a escalabilidade do negócio e gerencio de ponta a ponta a esteira de desenvolvimento, alinhando expectativas com clientes de alto padrão.",
    extra: "Foco: agilidade nas entregas, eficiência técnica da equipe e experiência do cliente.",
  },
  reator: {
    titulo: "Monitor de reator industrial",
    status: "Rank A · Dados e IA · Projeto pessoal",
    texto: "Pipeline em Python com séries temporais de vários sensores do benchmark Tennessee Eastman Process. Um modelo Isolation Forest aprende a operação saudável e aponta anomalias, tudo num dashboard em Streamlit com KPIs e alerta para o operador.",
    extra: "Ferramentas: Python, Machine Learning e Streamlit.",
  },
  creajr: {
    titulo: "Portfólio da CREA Jr-ES",
    status: "Rank A · Liderança · 2024–2025",
    texto: "Como assessora e depois supervisora de projetos, planejei, estruturei e supervisionei o portfólio de iniciativas estratégicas do núcleo, garantindo alinhamento com os objetivos de longo prazo.",
    extra: "Competências: gestão de projetos, gestão de tempo e gestão de equipes.",
  },
  laqua: {
    titulo: "Certificações ISO 22000 e PE-414",
    status: "Rank B · Qualidade · Água Mineral L’Aqua (2020–2021)",
    texto: "Participei das validações das certificações ISO 22000:2005 e ABNT PE-414 e montei planilhas analíticas de produção e vendas para apoiar as decisões da área comercial.",
    extra: "Competências: conformidade, padrões de qualidade e análise de dados.",
  },
};

const modalBriefing = document.querySelector("#modal-briefing");
const botoesBriefing = document.querySelectorAll("[data-briefing]");

if (modalBriefing && typeof bootstrap !== "undefined") {
  const modal = bootstrap.Modal.getOrCreateInstance(modalBriefing);
  const tituloModal = document.querySelector("#briefing-titulo");
  const statusModal = document.querySelector("#briefing-status");
  const textoModal = document.querySelector("#briefing-texto");
  const extraModal = document.querySelector("#briefing-extra");

  botoesBriefing.forEach((botao) => {
    botao.addEventListener("click", () => {
      const dados = briefings[botao.dataset.briefing];
      if (!dados) return;

      tituloModal.textContent = dados.titulo;
      statusModal.textContent = dados.status;
      textoModal.textContent = dados.texto;
      extraModal.textContent = dados.extra;
      modal.show();
    });
  });
}

/* ---------- 7. "Escolher este modo" (soluções por porte) ----------
   Destaca o card escolhido, já marca o porte no formulário
   e leva a pessoa até o Contato. */
const botoesModo = document.querySelectorAll("[data-modo]");
const campoPorte = document.querySelector("#porte");

botoesModo.forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".modo").forEach((card) => card.classList.remove("is-escolhido"));
    botao.closest(".modo").classList.add("is-escolhido");

    if (campoPorte) {
      campoPorte.value = botao.dataset.modo;
    }

    const contato = document.querySelector("#contato");
    const campoNomeModo = document.querySelector("#nome");
    if (contato) {
      contato.scrollIntoView({ behavior: "smooth" });
    }
    if (campoNomeModo) {
      setTimeout(() => campoNomeModo.focus({ preventScroll: true }), 700);
    }
  });
});

/* ---------- 8. Contador de caracteres da mensagem ---------- */
const campoMensagem = document.querySelector("#mensagem");
const contador = document.querySelector("#contador");

function atualizarContador() {
  if (!campoMensagem || !contador) return;
  const limite = campoMensagem.maxLength;
  const total = campoMensagem.value.length;
  contador.textContent = total + " / " + limite + " caracteres";
  contador.classList.toggle("is-quase", total > limite * 0.9); // fica amarelo perto do limite
}

if (campoMensagem) {
  campoMensagem.addEventListener("input", atualizarContador);
}

/* ---------- 9. Validação e feedback do formulário ----------
   O form tem novalidate: quem valida é este código, não o balão do navegador. */
const form = document.querySelector("#form-contato");

if (form) {
  const campoNome = document.querySelector("#nome");
  const campoEmail = document.querySelector("#email");
  const retorno = document.querySelector("#retorno");

  // marca o campo como certo ou errado (classes do Bootstrap)
  function marcarCampo(campo, valido) {
    campo.classList.toggle("is-invalid", !valido);
    campo.setAttribute("aria-invalid", valido ? "false" : "true");
  }

  // confere os 3 campos obrigatórios e devolve true se estiver tudo certo
  function validarFormulario() {
    const nomeOk = campoNome.value.trim() !== "";
    const emailOk = campoEmail.value.trim() !== "" && campoEmail.checkValidity();
    const mensagemOk = campoMensagem.value.trim() !== "";

    marcarCampo(campoNome, nomeOk);
    marcarCampo(campoEmail, emailOk);
    marcarCampo(campoMensagem, mensagemOk);

    return nomeOk && emailOk && mensagemOk;
  }

  form.addEventListener("submit", (evento) => {
    evento.preventDefault(); // o site não tem servidor: o envio é simulado aqui

    if (!validarFormulario()) {
      retorno.className = "retorno is-erro";
      retorno.textContent = "Mensagem não enviada: confira os campos marcados em vermelho.";
      const primeiroErro = form.querySelector(".is-invalid");
      if (primeiroErro) primeiroErro.focus();
      return; // para aqui
    }

    const primeiroNome = campoNome.value.trim().split(" ")[0];
    retorno.className = "retorno is-sucesso";
    retorno.textContent = "Obrigada, " + primeiroNome + "! Sua mensagem foi enviada. Vamos melhorar sua operação: a Amanda responde em breve.";

    form.reset();
    atualizarContador();
  });

  // enquanto a pessoa corrige, o vermelho some do campo
  [campoNome, campoEmail, campoMensagem].forEach((campo) => {
    campo.addEventListener("input", () => {
      if (campo.classList.contains("is-invalid")) {
        const valido = campo.value.trim() !== "" && campo.checkValidity();
        marcarCampo(campo, valido);
      }
    });
  });
}

/* ---------- 10. Botão "voltar ao topo" ----------
   Aparece só depois de rolar 500px. */
const btnTopo = document.querySelector("#btn-topo");

if (btnTopo) {
  window.addEventListener("scroll", () => {
    btnTopo.classList.toggle("is-visivel", window.scrollY > 500);
  });

  btnTopo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- 11. Menu do celular fecha ao escolher um link ---------- */
const menu = document.querySelector("#menu");
const linksMenu = document.querySelectorAll("#menu .nav-link");

if (menu && typeof bootstrap !== "undefined") {
  linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
}
