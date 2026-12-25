// Lume Estética — projeto demonstrativo de portfólio.
// Para adaptar a uma clínica real: troque o número abaixo pelo WhatsApp
// oficial (código do país + DDD + número, só dígitos) e ajuste os
// serviços, pacotes e horários nas listas a seguir.
const WHATSAPP = "5500000000000"; // número fictício demonstrativo

const SERVICOS = [
  { id: "limpeza-pele", nome: "Limpeza de pele profunda", categoria: "Facial", preco: 149, duracao: "1h15", destaque: "Mais procurado",
    descricao: "Higienização, esfoliação, extração cuidadosa e máscara calmante, com orientação de rotina para casa." },
  { id: "hidratacao-facial", nome: "Hidratação facial intensiva", categoria: "Facial", preco: 129, duracao: "1h",
    descricao: "Reposição de hidratação e viço para peles ressecadas ou sensibilizadas, com massagem facial relaxante." },
  { id: "peeling-suave", nome: "Peeling suave renovador", categoria: "Facial", preco: 179, duracao: "50 min",
    descricao: "Renovação delicada da superfície da pele para textura mais uniforme. Indicado após avaliação." },
  { id: "drenagem", nome: "Drenagem linfática corporal", categoria: "Corporal", preco: 139, duracao: "1h", destaque: "Mais procurado",
    descricao: "Manobras suaves e ritmadas para sensação de leveza e bem-estar no corpo todo." },
  { id: "massagem-relaxante", nome: "Massagem relaxante", categoria: "Corporal", preco: 119, duracao: "1h",
    descricao: "Uma hora para desacelerar: manobras relaxantes com óleo aromático e ambiente acolhedor." },
  { id: "esfoliacao-corporal", nome: "Esfoliação e hidratação corporal", categoria: "Corporal", preco: 159, duracao: "1h15",
    descricao: "Renovação da pele do corpo com esfoliação suave e hidratação profunda em seguida." },
  { id: "depilacao-pernas", nome: "Depilação — pernas completas", categoria: "Depilação", preco: 69, duracao: "45 min",
    descricao: "Cera morna com técnica cuidadosa e finalização calmante para a pele." },
  { id: "depilacao-virilha", nome: "Depilação — virilha", categoria: "Depilação", preco: 59, duracao: "30 min",
    descricao: "Atendimento discreto e respeitoso, com produtos adequados para áreas sensíveis." },
  { id: "depilacao-axilas", nome: "Depilação — axilas", categoria: "Depilação", preco: 29, duracao: "15 min",
    descricao: "Rápida e cuidadosa, ideal para encaixar na rotina." },
  { id: "design-sobrancelha", nome: "Design de sobrancelha", categoria: "Sobrancelha e olhar", preco: 45, duracao: "40 min", destaque: "Mais procurado",
    descricao: "Mapeamento do rosto e desenho que respeita o formato natural das suas sobrancelhas." },
  { id: "design-henna", nome: "Design com henna", categoria: "Sobrancelha e olhar", preco: 65, duracao: "50 min",
    descricao: "Design completo com preenchimento temporário em henna para um olhar mais marcado." },
  { id: "lash-lifting", nome: "Lash lifting", categoria: "Sobrancelha e olhar", preco: 119, duracao: "1h",
    descricao: "Curvatura e definição dos cílios naturais, sem extensão. Duração e cuidados explicados na avaliação." }
];

const PACOTES = [
  { id: "pacote-renova", nome: "Renova", precoDe: 407, preco: 329, destaque: false, sessoes: 3,
    descricao: "Para quem quer começar a cuidar da pele com constância.",
    itens: ["3 limpezas de pele profunda", "Avaliação inicial incluída", "Orientação de rotina em casa"] },
  { id: "pacote-leveza", nome: "Leveza", precoDe: 556, preco: 449, destaque: true, sessoes: 5,
    descricao: "O queridinho de quem vive com sensação de corpo pesado.",
    itens: ["4 drenagens linfáticas corporais", "1 massagem relaxante de presente", "Horários prioritários na agenda"] },
  { id: "pacote-olhar", nome: "Olhar em dia", precoDe: 270, preco: 219, destaque: false, sessoes: 7,
    descricao: "Sobrancelha sempre desenhada, sem precisar lembrar todo mês.",
    itens: ["6 designs de sobrancelha", "1 design com henna incluído", "Lembrete de retorno pelo WhatsApp"] }
];

/* Avaliação gratuita da primeira visita: valor zero demonstrativo.
   O fluxo de agendamento trata esse item sem etapa de pagamento. */
const AVALIACAO = { id: "avaliacao-gratuita", nome: "Avaliação gratuita — primeira visita", preco: 0, duracao: "30 min" };

/* Profissionais fictícias, só para demonstrar a escolha no agendamento. */
const PROFISSIONAIS = [
  { id: "sem-preferencia", nome: "Sem preferência" },
  { id: "marina", nome: "Marina (profissional demonstrativa)" },
  { id: "juliana", nome: "Juliana (profissional demonstrativa)" },
  { id: "camila", nome: "Camila (profissional demonstrativa)" }
];

const HORARIOS_SEMANA = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
const HORARIOS_SABADO = ["09:00", "10:00", "11:00", "12:00", "13:00"];

const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

const gradeServicos = document.getElementById("gradeServicos");
const filtrosEl = document.getElementById("filtros");
const contagemEl = document.getElementById("contagem");
const vazioEl = document.getElementById("vazio");
const campoServico = document.getElementById("campoServico");
const campoProfissional = document.getElementById("campoProfissional");
const notaAvaliacao = document.getElementById("notaAvaliacao");
const textoEnviarAgendamento = document.getElementById("textoEnviarAgendamento");
const campoData = document.getElementById("campoData");
const campoHorario = document.getElementById("campoHorario");
const campoNome = document.getElementById("campoNome");
const campoObs = document.getElementById("campoObs");
const formErro = document.getElementById("formErro");
const resumoEl = document.getElementById("resumo");

/* Filtro lembrado neste navegador, validado contra as categorias reais. */
function categoriaSalva() {
  try {
    const salva = localStorage.getItem("lume-demo-filtro");
    const validas = ["Todos", ...new Set(SERVICOS.map((s) => s.categoria))];
    if (validas.includes(salva)) return salva;
  } catch { /* sem armazenamento: começa em Todos */ }
  return "Todos";
}
let categoriaAtiva = categoriaSalva();

/* ---------- Serviços ---------- */
function renderizarFiltros() {
  const categorias = ["Todos", ...new Set(SERVICOS.map((s) => s.categoria))];
  filtrosEl.innerHTML = categorias
    .map((cat) => `<button type="button" class="filtro${cat === categoriaAtiva ? " ativo" : ""}" data-categoria="${cat}" aria-pressed="${cat === categoriaAtiva}">${cat}</button>`)
    .join("");
  filtrosEl.querySelectorAll(".filtro").forEach((botao) => {
    botao.addEventListener("click", () => {
      categoriaAtiva = botao.dataset.categoria;
      try { localStorage.setItem("lume-demo-filtro", categoriaAtiva); } catch { /* segue sem salvar */ }
      renderizarFiltros();
      renderizarServicos();
    });
  });
}

function renderizarServicos() {
  const lista = categoriaAtiva === "Todos"
    ? SERVICOS
    : SERVICOS.filter((s) => s.categoria === categoriaAtiva);

  gradeServicos.innerHTML = lista.map((s) => `
    <article class="cartao-servico">
      ${s.destaque ? `<span class="selo-destaque">${s.destaque}</span>` : ""}
      <span class="servico-categoria">${s.categoria}</span>
      <h3>${s.nome}</h3>
      <p>${s.descricao}</p>
      <div class="servico-rodape">
        <div class="servico-preco">
          <strong>${formatarPreco(s.preco)}</strong>
          <span>${s.duracao} de atendimento</span>
        </div>
        <button type="button" class="servico-agendar" data-agendar="${s.id}">Agendar</button>
      </div>
    </article>`).join("");

  contagemEl.textContent = lista.length === 1
    ? "1 serviço nesta categoria"
    : `${lista.length} serviços${categoriaAtiva === "Todos" ? "" : " nesta categoria"}`;
  vazioEl.hidden = lista.length > 0;

  gradeServicos.querySelectorAll("[data-agendar]").forEach((botao) => {
    botao.addEventListener("click", () => selecionarServico(botao.dataset.agendar));
  });
}

/* ---------- Pacotes ---------- */
/* Contador demonstrativo de sessões restantes: fica salvo só neste
   navegador (localStorage), sem conta e sem envio para servidor. */
function sessoesRestantes(pacote) {
  try {
    const salvo = Number(localStorage.getItem(`lume-demo-sessoes-${pacote.id}`));
    if (Number.isInteger(salvo) && salvo >= 0 && salvo <= pacote.sessoes) return salvo;
  } catch { /* navegador sem armazenamento: usa o total do pacote */ }
  return pacote.sessoes;
}

function salvarSessoesRestantes(pacote, valor) {
  const limitado = Math.max(0, Math.min(pacote.sessoes, valor));
  try { localStorage.setItem(`lume-demo-sessoes-${pacote.id}`, String(limitado)); } catch { /* segue sem salvar */ }
  const mostrador = document.getElementById(`sessoes-restantes-${pacote.id}`);
  if (mostrador) mostrador.textContent = String(limitado);
  const rotulo = document.getElementById(`sessoes-rotulo-${pacote.id}`);
  if (rotulo) rotulo.textContent = limitado === 1 ? "sessão restante" : "sessões restantes";
  return limitado;
}

function renderizarPacotes() {
  document.getElementById("gradePacotes").innerHTML = PACOTES.map((p) => {
    const restantes = sessoesRestantes(p);
    return `
    <article class="cartao-pacote${p.destaque ? " destaque" : ""}">
      ${p.destaque ? `<span class="selo-destaque">Mais escolhido</span>` : ""}
      <h3>Pacote ${p.nome}</h3>
      <p>${p.descricao}</p>
      <p class="pacote-sessoes">${p.sessoes} sessões incluídas neste pacote</p>
      <ul>${p.itens.map((item) => `<li>${item}</li>`).join("")}</ul>
      <div class="contador-sessoes" aria-label="Simulação de sessões restantes do pacote ${p.nome}">
        <span class="contador-titulo">Simulação demonstrativa de uso</span>
        <div class="contador-linha">
          <button type="button" class="contador-botao" data-sessao-menos="${p.id}" aria-label="Marcar uma sessão do pacote ${p.nome} como usada">−</button>
          <strong class="contador-valor" aria-live="polite"><span id="sessoes-restantes-${p.id}">${restantes}</span> <span id="sessoes-rotulo-${p.id}">${restantes === 1 ? "sessão restante" : "sessões restantes"}</span></strong>
          <button type="button" class="contador-botao" data-sessao-mais="${p.id}" aria-label="Devolver uma sessão ao pacote ${p.nome}">+</button>
        </div>
        <span class="contador-nota">Controle local de demonstração, salvo neste navegador. Numa clínica real, o saldo viria do cadastro da cliente.</span>
      </div>
      <div class="pacote-preco">
        <span class="de">${formatarPreco(p.precoDe)}</span>
        <strong>${formatarPreco(p.preco)}</strong>
        <span>parcelável no cartão — condições no agendamento</span>
      </div>
      <button type="button" class="botao ${p.destaque ? "botao-primario" : "botao-secundario"}" data-agendar="${p.id}">Quero este pacote</button>
    </article>`;
  }).join("");

  document.querySelectorAll("#gradePacotes [data-agendar]").forEach((botao) => {
    botao.addEventListener("click", () => selecionarServico(botao.dataset.agendar));
  });
  document.querySelectorAll("[data-sessao-menos], [data-sessao-mais]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const id = botao.dataset.sessaoMenos || botao.dataset.sessaoMais;
      const pacote = PACOTES.find((p) => p.id === id);
      if (!pacote) return;
      const atual = sessoesRestantes(pacote);
      salvarSessoesRestantes(pacote, atual + (botao.dataset.sessaoMais ? 1 : -1));
    });
  });
}

/* ---------- Agendamento ---------- */
function preencherProfissionais() {
  campoProfissional.innerHTML = PROFISSIONAIS
    .map((prof) => `<option value="${prof.id}">${prof.nome}</option>`)
    .join("");
  campoProfissional.value = "sem-preferencia";
}

function profissionalSelecionada() {
  return PROFISSIONAIS.find((prof) => prof.id === campoProfissional.value) || PROFISSIONAIS[0];
}

function preencherOpcoesServico() {
  const opcoesServicos = SERVICOS
    .map((s) => `<option value="${s.id}">${s.nome} — ${formatarPreco(s.preco)} (${s.duracao})</option>`)
    .join("");
  const opcoesPacotes = PACOTES
    .map((p) => `<option value="${p.id}">Pacote ${p.nome} — ${formatarPreco(p.preco)}</option>`)
    .join("");
  campoServico.innerHTML = `
    <option value="">Escolha um serviço ou pacote…</option>
    <optgroup label="Primeira visita"><option value="${AVALIACAO.id}">${AVALIACAO.nome} — R$ 0 (${AVALIACAO.duracao}, sem pagamento)</option></optgroup>
    <optgroup label="Serviços">${opcoesServicos}</optgroup>
    <optgroup label="Pacotes">${opcoesPacotes}</optgroup>`;
}

function buscarItem(id) {
  if (id === AVALIACAO.id) return { nome: AVALIACAO.nome, preco: 0, detalhe: AVALIACAO.duracao, gratuita: true };
  const servico = SERVICOS.find((s) => s.id === id);
  if (servico) return { nome: servico.nome, preco: servico.preco, detalhe: servico.duracao };
  const pacote = PACOTES.find((p) => p.id === id);
  if (pacote) return { nome: `Pacote ${pacote.nome}`, preco: pacote.preco, detalhe: "pacote", sessoes: pacote.sessoes };
  return null;
}

function selecionarServico(id) {
  campoServico.value = id;
  atualizarResumo();
  document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
  campoData.focus({ preventScroll: true });
}

document.querySelectorAll(".js-avaliacao").forEach((botao) => {
  botao.addEventListener("click", () => selecionarServico(AVALIACAO.id));
});

function dataLocalISO(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function configurarDataMinima() {
  const hoje = new Date();
  campoData.min = dataLocalISO(hoje);
  const limite = new Date(hoje);
  limite.setDate(limite.getDate() + 60);
  campoData.max = dataLocalISO(limite);
}

function atualizarHorarios() {
  const valorAnterior = campoHorario.value;
  let horarios = [];
  let aviso = "Escolha…";

  if (campoData.value) {
    const [ano, mes, dia] = campoData.value.split("-").map(Number);
    const data = new Date(ano, mes - 1, dia);
    const diaSemana = data.getDay();
    if (diaSemana === 0) {
      aviso = "Domingo não atendemos";
    } else if (diaSemana === 6) {
      horarios = HORARIOS_SABADO;
    } else {
      horarios = HORARIOS_SEMANA;
    }
    // No dia de hoje, esconde horários que já passaram.
    if (campoData.value === dataLocalISO(new Date())) {
      const agora = new Date();
      horarios = horarios.filter((h) => {
        const [hh, mm] = h.split(":").map(Number);
        return hh > agora.getHours() || (hh === agora.getHours() && mm > agora.getMinutes());
      });
      if (horarios.length === 0 && diaSemana !== 0) aviso = "Sem horários restantes hoje";
    }
  }

  campoHorario.innerHTML = `<option value="">${aviso}</option>` +
    horarios.map((h) => `<option value="${h}">${h.replace(":", "h")}</option>`).join("");
  if (horarios.includes(valorAnterior)) campoHorario.value = valorAnterior;
  campoHorario.disabled = horarios.length === 0;
}

function formatarDataBR(iso) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);
  return data.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
}

function atualizarResumo() {
  const item = buscarItem(campoServico.value);
  notaAvaliacao.hidden = !(item && item.gratuita);
  textoEnviarAgendamento.textContent = item && item.gratuita
    ? "Confirmar avaliação gratuita pelo WhatsApp"
    : "Continuar para o pagamento";
  if (!item) {
    resumoEl.classList.remove("visivel");
    resumoEl.innerHTML = "";
    return;
  }
  let texto = item.gratuita
    ? `Você escolheu <strong>${item.nome}</strong> — <strong>gratuita (R$ 0 demonstrativo, sem pagamento)</strong>`
    : `Você escolheu <strong>${item.nome}</strong> — ${formatarPreco(item.preco)}`;
  texto += `, com <strong>${profissionalSelecionada().nome}</strong>`;
  if (item.sessoes) texto += ` (${item.sessoes} sessões incluídas)`;
  if (campoData.value && campoHorario.value) {
    texto += `, com preferência para <strong>${formatarDataBR(campoData.value)} às ${campoHorario.value.replace(":", "h")}</strong>`;
  } else if (campoData.value) {
    texto += `, no dia <strong>${formatarDataBR(campoData.value)}</strong> — agora escolha o horário`;
  } else {
    texto += ` — agora escolha o dia e o horário`;
  }
  resumoEl.innerHTML = texto + ".";
  resumoEl.classList.add("visivel");
}

function mostrarErro(mensagem) {
  formErro.textContent = mensagem;
  formErro.hidden = !mensagem;
}

document.getElementById("formAgendar").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const item = buscarItem(campoServico.value);

  if (!item) {
    mostrarErro("Escolha um serviço ou pacote para continuar.");
    campoServico.focus();
    return;
  }
  if (!campoData.value) {
    mostrarErro("Escolha a data de preferência.");
    campoData.focus();
    return;
  }
  const [ano, mes, dia] = campoData.value.split("-").map(Number);
  if (new Date(ano, mes - 1, dia).getDay() === 0) {
    mostrarErro("Não atendemos aos domingos. Escolha outro dia, por favor.");
    campoData.focus();
    return;
  }
  if (!campoHorario.value) {
    mostrarErro("Escolha um horário de preferência.");
    campoHorario.focus();
    return;
  }
  mostrarErro("");

  const nome = campoNome.value.trim();
  const obs = campoObs.value.trim();
  const linhas = [
    `Olá, Lume Estética! ${nome ? `Sou ${nome} e ` : ""}gostaria de agendar:`,
    "",
    `Serviço: ${item.nome} (${item.gratuita ? "gratuita — R$ 0, sem pagamento" : formatarPreco(item.preco)})`,
    `Profissional: ${profissionalSelecionada().nome}`,
    `Data de preferência: ${formatarDataBR(campoData.value)}`,
    `Horário de preferência: ${campoHorario.value.replace(":", "h")}`
  ];
  if (obs) linhas.push(`Observações: ${obs}`);
  linhas.push("", "Podem confirmar a disponibilidade? Obrigada!");

  // Guarda a escolha para montar o lembrete na tela de confirmação.
  window.agendamentoDemo = {
    itemId: campoServico.value,
    servico: item.nome,
    profissional: profissionalSelecionada().nome,
    data: formatarDataBR(campoData.value),
    dataISO: campoData.value,
    horario: campoHorario.value.replace(":", "h"),
    nome,
    gratuita: Boolean(item.gratuita)
  };

  const aoEnviarWhats = () => {
      const finais = [...linhas];
      if (window.formaPagamentoDemo) finais.splice(finais.length - 2, 0, `Pagamento: ${window.formaPagamentoDemo}`);
      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(finais.join("\n"))}`;
      window.open(url, "_blank", "noopener");
    };
  const aoNovoPedido = () => { window.formaPagamentoDemo = ""; document.getElementById("formAgendar").reset(); preencherProfissionais(); atualizarHorarios(); atualizarResumo(); };

  if (item.gratuita) {
    // Valor zero: nenhuma cobrança, nenhum Pix/cartão — só a confirmação.
    window.formaPagamentoDemo = "Avaliação gratuita (demonstrativo) — sem pagamento";
    abrirConfirmacaoSemPagamento(aoEnviarWhats, aoNovoPedido);
    return;
  }

  // Etapa de pagamento demonstrativa antes de confirmar pelo WhatsApp.
  abrirPagamentoDemo(item.preco, aoEnviarWhats, aoNovoPedido);
});

[campoServico, campoProfissional, campoData, campoHorario].forEach((campo) => {
  campo.addEventListener("change", () => {
    if (campo === campoData) atualizarHorarios();
    mostrarErro("");
    atualizarResumo();
  });
});

/* ---------- Menu móvel ---------- */
const menuBotao = document.getElementById("menuBotao");
const menu = document.getElementById("menu");
menuBotao.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuBotao.setAttribute("aria-expanded", String(aberto));
  menuBotao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});
function fecharMenu(devolverFoco) {
  menu.classList.remove("aberto");
  menuBotao.setAttribute("aria-expanded", "false");
  menuBotao.setAttribute("aria-label", "Abrir menu");
  if (devolverFoco) menuBotao.focus();
}
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => fecharMenu(false));
});
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && menu.classList.contains("aberto")) fecharMenu(true);
});

/* ---------- Animação de entrada ---------- */
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

/* ---------- Início ---------- */
renderizarFiltros();
renderizarServicos();
renderizarPacotes();
preencherOpcoesServico();
preencherProfissionais();
configurarDataMinima();
atualizarHorarios();

/* ---------- Pagamento demonstrativo ----------
   Simulação visual de checkout: nenhum pagamento real é processado,
   nenhum dado de cartão sai desta página ou fica armazenado.
   Em produção, o pagamento entra por um provedor reconhecido
   (gateway de Pix/cartão), sem armazenar cartão no site. */
const pagamentoDemo = { total: 0, forma: "pix", aoEnviarWhats: null, aoNovoPedido: null, focoAnterior: null };
window.formaPagamentoDemo = "";

function pgtoMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function pgtoDesenharQr() {
  const canvas = document.getElementById("pgto-qr");
  const ctx = canvas.getContext("2d");
  const modulos = 25, tamanho = canvas.width / modulos;
  let semente = Math.round(pagamentoDemo.total * 100) + 42;
  const aleatorio = () => { semente = (semente * 1103515245 + 12345) % 2147483648; return semente / 2147483648; };
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#111111";
  for (let y = 0; y < modulos; y++) for (let x = 0; x < modulos; x++)
    if (aleatorio() > 0.52) ctx.fillRect(x * tamanho, y * tamanho, tamanho, tamanho);
  // Cantos no estilo dos marcadores de um QR de verdade (só ilustração).
  const marcador = (mx, my) => {
    ctx.fillStyle = "#111"; ctx.fillRect(mx * tamanho, my * tamanho, 7 * tamanho, 7 * tamanho);
    ctx.fillStyle = "#fff"; ctx.fillRect((mx + 1) * tamanho, (my + 1) * tamanho, 5 * tamanho, 5 * tamanho);
    ctx.fillStyle = "#111"; ctx.fillRect((mx + 2) * tamanho, (my + 2) * tamanho, 3 * tamanho, 3 * tamanho);
  };
  marcador(0, 0); marcador(modulos - 7, 0); marcador(0, modulos - 7);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(canvas.width / 2 - 34, canvas.height / 2 - 13, 68, 26);
  ctx.fillStyle = "#b3261e"; ctx.font = "bold 15px sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("DEMO", canvas.width / 2, canvas.height / 2 + 1);
}

function pgtoAtualizarParcelas() {
  const select = document.getElementById("pgto-parcelas");
  select.innerHTML = [1, 2, 3, 4, 5, 6].map((n) =>
    `<option value="${n}">${n}x de ${pgtoMoeda(pagamentoDemo.total / n)}${n === 1 ? " à vista" : " sem juros (demonstrativo)"}</option>`
  ).join("");
}

function pgtoMostrarPainel() {
  const forma = document.querySelector('input[name="pgto-forma"]:checked').value;
  pagamentoDemo.forma = forma;
  ["pix", "cartao", "local"].forEach((f) => {
    document.getElementById(`pgto-painel-${f}`).hidden = f !== forma;
  });
  document.getElementById("pgto-erro").hidden = true;
}

function abrirPagamentoDemo(total, aoEnviarWhats, aoNovoPedido) {
  pagamentoDemo.focoAnterior = document.activeElement;
  pagamentoDemo.total = total;
  pagamentoDemo.aoEnviarWhats = aoEnviarWhats;
  pagamentoDemo.aoNovoPedido = aoNovoPedido;
  document.getElementById("pgto-total").textContent = pgtoMoeda(total);
  document.getElementById("pgto-etapa").hidden = false;
  document.getElementById("pgto-confirmacao").hidden = true;
  document.querySelector('input[name="pgto-forma"][value="pix"]').checked = true;
  pgtoMostrarPainel();
  pgtoDesenharQr();
  pgtoAtualizarParcelas();
  document.getElementById("pgto-titulo").textContent = "Pagamento";
  const modal = document.getElementById("pgto-modal");
  if (!modal.open) modal.showModal();
  document.getElementById("pgto-titulo").focus();
}

/* Valor zero (avaliação gratuita): confirma sem Pix, cartão ou cobrança. */
function abrirConfirmacaoSemPagamento(aoEnviarWhats, aoNovoPedido) {
  pagamentoDemo.focoAnterior = document.activeElement;
  pagamentoDemo.total = 0;
  pagamentoDemo.aoEnviarWhats = aoEnviarWhats;
  pagamentoDemo.aoNovoPedido = aoNovoPedido;
  const modal = document.getElementById("pgto-modal");
  if (!modal.open) modal.showModal();
  mostrarConfirmacaoDemo("Avaliação gratuita (demonstrativo) — sem pagamento", 0, true);
}

/* Tela de confirmação compartilhada (pago demonstrativo ou gratuito). */
function mostrarConfirmacaoDemo(rotulo, total, gratuita) {
  document.getElementById("pgto-numero-pedido").textContent =
    "DEMO-" + Math.floor(100000 + Math.random() * 900000);
  document.getElementById("pgto-forma-resumo").textContent = rotulo;
  document.getElementById("pgto-total-resumo").textContent = pgtoMoeda(total);
  document.getElementById("pgto-confirmacao-titulo").textContent = gratuita
    ? "Avaliação gratuita demonstrativa registrada!"
    : "Pedido demonstrativo confirmado!";
  document.getElementById("pgto-confirmacao-aviso").innerHTML = gratuita
    ? "Avaliação gratuita demonstrativa: <strong>nenhum pagamento é necessário</strong> e nenhum agendamento real foi enviado. Confirme o horário pelo WhatsApp fictício abaixo."
    : "Isto foi uma simulação: <strong>nenhum pagamento foi processado</strong> e nenhum pedido real foi enviado.";
  preencherLembreteDemo();
  preencherRetornoDemo();
  salvarUltimaVisitaDemo();
  document.getElementById("pgto-etapa").hidden = true;
  document.getElementById("pgto-confirmacao").hidden = false;
  document.getElementById("pgto-confirmacao-titulo").focus();
}

function pgtoErro(mensagem, campoId) {
  const erro = document.getElementById("pgto-erro");
  erro.textContent = mensagem;
  erro.hidden = false;
  if (campoId) document.getElementById(campoId).focus();
}

function pgtoValidarCartao() {
  const numero = document.getElementById("pgto-cartao-numero").value.replace(/\D/g, "");
  if (numero.length !== 16) { pgtoErro("Confira o número do cartão de teste: são 16 dígitos (ex.: 4242 4242 4242 4242).", "pgto-cartao-numero"); return false; }
  // Conferência de formato (dígito verificador), só para a demonstração parecer real.
  let soma = 0;
  for (let i = 0; i < 16; i++) {
    let d = Number(numero[15 - i]);
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    soma += d;
  }
  if (soma % 10 !== 0) { pgtoErro("Esse número não passa na conferência de formato. Use o cartão de teste 4242 4242 4242 4242.", "pgto-cartao-numero"); return false; }
  if (document.getElementById("pgto-cartao-nome").value.trim().length < 3) {
    pgtoErro("Informe um nome de teste para o cartão.", "pgto-cartao-nome"); return false;
  }
  const validade = document.getElementById("pgto-cartao-validade").value;
  const partes = validade.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  if (!partes) { pgtoErro("Validade no formato MM/AA, ex.: 12/30.", "pgto-cartao-validade"); return false; }
  const agora = new Date();
  const anoValidade = 2000 + Number(partes[2]);
  if (anoValidade < agora.getFullYear() || (anoValidade === agora.getFullYear() && Number(partes[1]) < agora.getMonth() + 1)) {
    pgtoErro("Essa validade já passou. Use uma data futura de teste, ex.: 12/30.", "pgto-cartao-validade"); return false;
  }
  if (!/^\d{3,4}$/.test(document.getElementById("pgto-cartao-cvv").value.trim())) {
    pgtoErro("CVV com 3 ou 4 dígitos (ex.: 123).", "pgto-cartao-cvv"); return false;
  }
  return true;
}

document.querySelectorAll('input[name="pgto-forma"]').forEach((radio) =>
  radio.addEventListener("change", pgtoMostrarPainel));

document.getElementById("pgto-cartao-numero").addEventListener("input", (e) => {
  const digitos = e.target.value.replace(/\D/g, "").slice(0, 16);
  e.target.value = digitos.replace(/(\d{4})(?=\d)/g, "$1 ");
});
document.getElementById("pgto-cartao-validade").addEventListener("input", (e) => {
  const digitos = e.target.value.replace(/\D/g, "").slice(0, 4);
  e.target.value = digitos.length > 2 ? digitos.slice(0, 2) + "/" + digitos.slice(2) : digitos;
});
document.getElementById("pgto-cartao-cvv").addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4);
});

document.getElementById("pgto-copiar").addEventListener("click", async () => {
  const campo = document.getElementById("pgto-codigo-pix");
  try { await navigator.clipboard.writeText(campo.value); }
  catch { campo.select(); document.execCommand("copy"); }
  document.getElementById("pgto-copiar").textContent = "Copiado!";
  setTimeout(() => { document.getElementById("pgto-copiar").textContent = "Copiar"; }, 2000);
});

const PGTO_ROTULOS = { pix: "Pix (demonstrativo)", cartao: "Cartão de crédito (demonstrativo)", local: "Pagar no local / na entrega" };

document.getElementById("pgto-confirmar").addEventListener("click", () => {
  if (pagamentoDemo.forma === "cartao" && !pgtoValidarCartao()) return;
  document.getElementById("pgto-erro").hidden = true;
  let rotulo = PGTO_ROTULOS[pagamentoDemo.forma];
  if (pagamentoDemo.forma === "cartao") {
    const parcelas = document.getElementById("pgto-parcelas").value;
    rotulo += ` em ${parcelas}x de ${pgtoMoeda(pagamentoDemo.total / parcelas)}`;
  }
  window.formaPagamentoDemo = rotulo;
  // Limpa os campos do cartão de teste assim que a simulação termina.
  ["pgto-cartao-numero", "pgto-cartao-nome", "pgto-cartao-validade", "pgto-cartao-cvv"]
    .forEach((id) => { document.getElementById(id).value = ""; });
  mostrarConfirmacaoDemo(rotulo, pagamentoDemo.total, false);
});

/* Lembrete do horário: mensagem pronta para a cliente guardar ou
   encaminhar. É demonstrativo — nada é enviado automaticamente. */
function preencherLembreteDemo() {
  const dados = window.agendamentoDemo || {};
  const saudacao = dados.nome ? `Olá, ${dados.nome}!` : "Olá!";
  const texto = [
    `${saudacao} Este é o lembrete do seu horário na Lume Estética:`,
    "",
    `Serviço: ${dados.servico || "a confirmar"}`,
    `Profissional: ${dados.profissional || "Sem preferência"}`,
    `Data: ${dados.data || "a confirmar"}`,
    `Horário: ${dados.horario || "a confirmar"}`,
    "",
    "Se precisar remarcar, avise com pelo menos 4 horas de antecedência. Até lá!"
  ].join("\n");
  document.getElementById("lembrete-texto").textContent = texto;
  document.getElementById("lembrete-feedback").textContent = "";
  document.getElementById("lembrete-whats").href =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

/* Retorno demonstrativo: sugestão em 30 dias a partir da data escolhida.
   Nada é enviado automaticamente; a última visita fica só neste navegador. */
function dataRetornoISO(dataISO) {
  const partes = String(dataISO || "").split("-").map(Number);
  if (partes.length !== 3 || partes.some((n) => !Number.isInteger(n))) return "";
  const data = new Date(partes[0], partes[1] - 1, partes[2]);
  data.setDate(data.getDate() + 30);
  return dataLocalISO(data);
}

function formatarDataCompleta(iso) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return new Date(ano, mes - 1, dia).toLocaleDateString("pt-BR",
    { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function textoRetornoDemo(dados, retornoISO) {
  const saudacao = dados.nome ? `Olá, ${dados.nome}!` : "Olá!";
  return [
    `${saudacao} Que tal agendar seu retorno na Lume Estética?`,
    "",
    `Sugestão de retorno (30 dias depois): ${formatarDataCompleta(retornoISO)}`,
    `Último cuidado: ${dados.servico || "a confirmar"}`,
    `Profissional: ${dados.profissional || "Sem preferência"}`,
    "",
    "Mensagem demonstrativa: nada foi enviado automaticamente. Responda por aqui para escolher o melhor horário."
  ].join("\n");
}

function preencherRetornoDemo() {
  const dados = window.agendamentoDemo || {};
  const retornoISO = dataRetornoISO(dados.dataISO) || dataRetornoISO(dataLocalISO(new Date()));
  const texto = textoRetornoDemo(dados, retornoISO);
  document.getElementById("retorno-texto").textContent = texto;
  document.getElementById("retorno-feedback").textContent = "";
  document.getElementById("retorno-whats").href =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

function salvarUltimaVisitaDemo() {
  const dados = window.agendamentoDemo || {};
  if (!dados.dataISO) return;
  try {
    localStorage.setItem("lume-demo-ultima-visita", JSON.stringify({
      itemId: dados.itemId || "",
      servico: String(dados.servico || "").slice(0, 120),
      profissional: String(dados.profissional || "Sem preferência").slice(0, 120),
      dataISO: dados.dataISO,
      retornoISO: dataRetornoISO(dados.dataISO)
    }));
    localStorage.removeItem("lume-demo-retorno-dispensado");
  } catch { /* sem armazenamento: o retorno continua visível na confirmação */ }
}

function lerUltimaVisitaDemo() {
  try {
    const dados = JSON.parse(localStorage.getItem("lume-demo-ultima-visita") || "null");
    if (!dados || typeof dados !== "object") return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dados.dataISO || "")) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dados.retornoISO || "")) return null;
    return {
      itemId: typeof dados.itemId === "string" ? dados.itemId : "",
      servico: String(dados.servico || "seu cuidado").slice(0, 120),
      profissional: String(dados.profissional || "Sem preferência").slice(0, 120),
      dataISO: dados.dataISO,
      retornoISO: dados.retornoISO
    };
  } catch { return null; }
}

function mostrarAvisoRetorno() {
  const visita = lerUltimaVisitaDemo();
  const aviso = document.getElementById("avisoRetorno");
  if (!visita || !aviso) return;
  try {
    if (localStorage.getItem("lume-demo-retorno-dispensado") === visita.retornoISO) return;
  } catch { /* mostra mesmo sem conseguir ler a dispensa */ }
  const hojeISO = dataLocalISO(new Date());
  const quando = visita.retornoISO <= hojeISO
    ? `a sugestão de retorno era para ${formatarDataCompleta(visita.retornoISO)}`
    : `sugerimos retornar por volta de ${formatarDataCompleta(visita.retornoISO)} (30 dias depois da última visita demonstrativa)`;
  document.getElementById("avisoRetornoTexto").textContent =
    `Última visita demonstrativa: ${visita.servico}, com ${visita.profissional}, em ${formatarDataCompleta(visita.dataISO)}. Para manter a constância, ${quando}.`;
  aviso.hidden = false;
}

document.getElementById("avisoRetornoDispensar").addEventListener("click", () => {
  const visita = lerUltimaVisitaDemo();
  try {
    if (visita) localStorage.setItem("lume-demo-retorno-dispensado", visita.retornoISO);
  } catch { /* dispensa só nesta tela */ }
  document.getElementById("avisoRetorno").hidden = true;
  document.getElementById("agendarTitulo").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("avisoRetornoAgendar").addEventListener("click", () => {
  const visita = lerUltimaVisitaDemo();
  document.getElementById("avisoRetorno").hidden = true;
  if (visita && buscarItem(visita.itemId)) campoServico.value = visita.itemId;
  const prof = PROFISSIONAIS.find((p) => p.nome === (visita && visita.profissional));
  if (prof) campoProfissional.value = prof.id;
  if (visita) {
    const hojeISO = dataLocalISO(new Date());
    const [ano, mes, dia] = visita.retornoISO.split("-").map(Number);
    const domingo = new Date(ano, mes - 1, dia).getDay() === 0;
    if (visita.retornoISO >= hojeISO && visita.retornoISO <= campoData.max && !domingo) {
      campoData.value = visita.retornoISO;
      atualizarHorarios();
    }
  }
  atualizarResumo();
  document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
  campoData.focus({ preventScroll: true });
});

document.getElementById("retorno-copiar").addEventListener("click", async () => {
  const texto = document.getElementById("retorno-texto").textContent;
  const feedback = document.getElementById("retorno-feedback");
  try {
    await navigator.clipboard.writeText(texto);
    feedback.textContent = "Texto do retorno copiado.";
  } catch {
    feedback.textContent = "Não foi possível copiar automaticamente — selecione o texto acima e copie manualmente.";
  }
});

mostrarAvisoRetorno();

document.getElementById("lembrete-copiar").addEventListener("click", async () => {
  const texto = document.getElementById("lembrete-texto").textContent;
  const feedback = document.getElementById("lembrete-feedback");
  try {
    await navigator.clipboard.writeText(texto);
    feedback.textContent = "Texto do lembrete copiado.";
  } catch {
    feedback.textContent = "Não foi possível copiar automaticamente — selecione o texto acima e copie manualmente.";
  }
});

document.getElementById("pgto-enviar-whats").addEventListener("click", () => {
  if (pagamentoDemo.aoEnviarWhats) pagamentoDemo.aoEnviarWhats();
});
document.getElementById("pgto-novo").addEventListener("click", () => {
  document.getElementById("pgto-modal").close();
  if (pagamentoDemo.aoNovoPedido) pagamentoDemo.aoNovoPedido();
});
["pgto-fechar", "pgto-fechar-2"].forEach((id) =>
  document.getElementById(id).addEventListener("click", () =>
    document.getElementById("pgto-modal").close()));
/* Esc fecha o dialog nativamente; ao fechar, o foco volta para quem abriu. */
document.getElementById("pgto-modal").addEventListener("close", () => {
  const anterior = pagamentoDemo.focoAnterior;
  if (anterior && document.contains(anterior)) anterior.focus();
});

/* ---------- Tema claro/escuro ----------
   Sem escolha manual, segue o aparelho (prefers-color-scheme no CSS).
   O botão grava a preferência só neste navegador. */
(() => {
  const botao = document.getElementById("botaoTema");
  const texto = document.getElementById("textoTema");
  const icone = document.getElementById("iconeTema");
  const midia = window.matchMedia("(prefers-color-scheme: dark)");
  function temaAtual() {
    const manual = document.documentElement.dataset.tema;
    if (manual === "claro" || manual === "escuro") return manual;
    return midia.matches ? "escuro" : "claro";
  }
  function refletirTema() {
    const escuro = temaAtual() === "escuro";
    botao.setAttribute("aria-pressed", String(escuro));
    botao.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
    texto.textContent = escuro ? "Tema claro" : "Tema escuro";
    icone.textContent = escuro ? "☀" : "☾";
  }
  botao.addEventListener("click", () => {
    const novo = temaAtual() === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = novo;
    try { localStorage.setItem("lume-demo-tema", novo); } catch { /* vale só nesta visita */ }
    refletirTema();
  });
  if (midia.addEventListener) midia.addEventListener("change", refletirTema);
  refletirTema();
})();

/* ---------- Movimento cinematográfico ----------
   Entrada em camadas, revelação por rolagem, parallax leve,
   contadores do próprio catálogo e microinterações.
   CSS + JS puro, só transform/opacity, respeitando
   quem prefere menos movimento. */
(() => {
  const CONFIG = {
    titulo: "#heroTitulo",
    heroItens: ".hero-selo, .hero-texto, .hero-acoes, .hero-dados",
    fundoHero: ".hero-imagem",
    conteudoHero: ".hero-conteudo",
    proxima: "#servicos",
    cartoes: ".cartao-servico, .cartao-pacote, .cartao-horario",
    grades: ["#gradeServicos", "#gradePacotes"],
    revelarExtra: "",
    grupos: [".grade-pacotes", ".grade-horarios", ".faq"],
    parallaxImagens: ".sobre-imagens img",
    magneticos: ".botao-primario, .botao-secundario, .servico-agendar, .menu-cta",
    numeros: {
      "num-servicos": SERVICOS.length,
      "num-categorias": new Set(SERVICOS.map((s) => s.categoria)).size,
      "num-pacotes": PACOTES.length
    },
    escalaHero: 1.18, fatorParallax: 0.14, tetoParallax: 60
  };
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ponteiroFino = window.matchMedia("(pointer: fine)").matches;
  document.body.classList.add("js-anim");

  const hero = document.querySelector(".hero");
  const titulo = document.querySelector(CONFIG.titulo);
  const fundoHero = CONFIG.fundoHero ? document.querySelector(CONFIG.fundoHero) : null;
  const conteudoHero = CONFIG.conteudoHero ? document.querySelector(CONFIG.conteudoHero) : null;
  const topo = document.querySelector(".topo");

  /* Barra de progresso de leitura */
  const barra = document.createElement("div");
  barra.className = "progresso-leitura";
  barra.setAttribute("aria-hidden", "true");
  document.body.appendChild(barra);

  /* Título revelado palavra por palavra, preservando destaques */
  function dividirTitulo(elemento) {
    let indice = 0;
    const andar = (no) => {
      [...no.childNodes].forEach((filho) => {
        if (filho.nodeType === 3) {
          const fragmento = document.createDocumentFragment();
          filho.textContent.split(/(\s+)/).forEach((parte) => {
            if (!parte) return;
            if (/^\s+$/.test(parte)) {
              fragmento.appendChild(document.createTextNode(" "));
            } else {
              const mascara = document.createElement("span");
              mascara.className = "palavra";
              const dentro = document.createElement("span");
              dentro.className = "palavra-dentro";
              dentro.textContent = parte;
              dentro.style.setProperty("--i", indice++);
              mascara.appendChild(dentro);
              fragmento.appendChild(mascara);
            }
          });
          no.replaceChild(fragmento, filho);
        } else if (filho.nodeType === 1 && filho.tagName !== "BR") {
          andar(filho);
        }
      });
    };
    andar(elemento);
  }

  if (titulo) {
    if (reduzido) {
      titulo.classList.add("titulo-cine", "pronto");
    } else {
      dividirTitulo(titulo);
      titulo.classList.add("titulo-cine");
      requestAnimationFrame(() => requestAnimationFrame(() => titulo.classList.add("pronto")));
    }
  }

  /* Camadas do hero em sequência + indicador de rolagem */
  if (hero) {
    hero.classList.add("entrada-hero");
    if (conteudoHero) conteudoHero.classList.remove("revelar");
    document.querySelectorAll(CONFIG.heroItens).forEach((el, i) => {
      el.classList.add("hero-item");
      el.style.setProperty("--atraso", (320 + i * 140) + "ms");
    });
    if (CONFIG.proxima && !reduzido) {
      const indicador = document.createElement("a");
      indicador.className = "indicador-rolagem";
      indicador.href = CONFIG.proxima;
      indicador.setAttribute("aria-label", "Rolar para ver mais");
      indicador.innerHTML = "<span></span>";
      hero.appendChild(indicador);
    }
  }

  /* Mais alvos de revelação e escalonamento dentro dos grupos */
  if (CONFIG.revelarExtra) {
    document.querySelectorAll(CONFIG.revelarExtra).forEach((el) => el.classList.add("revelar"));
  }
  CONFIG.grupos.forEach((seletor) => {
    document.querySelectorAll(seletor).forEach((grupo) => {
      [...grupo.children].forEach((filho, i) => {
        filho.style.setProperty("--atraso", Math.min(i, 8) * 90 + "ms");
      });
    });
  });
  const observadorRevelar = ("IntersectionObserver" in window && !reduzido)
    ? new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observadorRevelar.unobserve(entrada.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" })
    : null;
  document.querySelectorAll(".revelar:not(.visivel)").forEach((el) => {
    if (observadorRevelar) observadorRevelar.observe(el);
    else el.classList.add("visivel");
  });

  /* Cartões: entrada escalonada, inclusive após busca/filtro */
  const observadorCartoes = ("IntersectionObserver" in window && !reduzido)
    ? new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const el = entrada.target;
          el.classList.add("visivel");
          observadorCartoes.unobserve(el);
          const atraso = parseInt(el.style.getPropertyValue("--atraso"), 10) || 0;
          setTimeout(() => el.classList.add("assentado"), 900 + atraso);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" })
    : null;

  function prepararCartao(el, i) {
    if (el.classList.contains("anim-cartao")) return;
    el.classList.remove("revelar");
    el.classList.add("anim-cartao");
    el.style.setProperty("--atraso", Math.min(i, 8) * 55 + "ms");
    el.querySelectorAll("button").forEach((b) => b.classList.add("brilho"));
    if (observadorCartoes) observadorCartoes.observe(el);
    else el.classList.add("visivel", "assentado");
  }
  document.querySelectorAll(CONFIG.cartoes).forEach(prepararCartao);
  CONFIG.grades.forEach((seletor) => {
    const grade = document.querySelector(seletor);
    if (!grade || !("MutationObserver" in window)) return;
    new MutationObserver(() => {
      grade.querySelectorAll(CONFIG.cartoes).forEach(prepararCartao);
    }).observe(grade, { childList: true });
  });

  /* Contadores com números reais do catálogo */
  function animarContador(el, alvo) {
    if (reduzido) { el.textContent = alvo; return; }
    const inicio = performance.now();
    const duracao = 1300;
    const passo = (agora) => {
      const p = Math.min((agora - inicio) / duracao, 1);
      const suave = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(alvo * suave);
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }
  Object.entries(CONFIG.numeros).forEach(([id, alvo]) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (reduzido || !("IntersectionObserver" in window)) { el.textContent = alvo; return; }
    const observador = new IntersectionObserver((entradas) => {
      if (entradas[0].isIntersecting) {
        animarContador(el, alvo);
        observador.disconnect();
      }
    }, { threshold: 0.4 });
    observador.observe(el);
  });

  /* Botões com brilho e leve magnetismo no mouse */
  document.querySelectorAll(CONFIG.magneticos).forEach((b) => b.classList.add("brilho"));
  if (ponteiroFino && !reduzido) {
    let atual = null;
    let quadroPendente = false;
    let ultimoEvento = null;
    const mover = () => {
      quadroPendente = false;
      const evento = ultimoEvento;
      if (!evento) return;
      const botao = evento.target.closest(CONFIG.magneticos);
      if (botao !== atual) {
        if (atual) atual.style.transform = "";
        atual = botao;
      }
      if (!botao || botao.disabled) return;
      const caixa = botao.getBoundingClientRect();
      const dx = ((evento.clientX - caixa.left) / caixa.width - 0.5) * 9;
      const dy = ((evento.clientY - caixa.top) / caixa.height - 0.5) * 7;
      botao.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
    };
    document.addEventListener("pointermove", (evento) => {
      ultimoEvento = evento;
      if (!quadroPendente) { quadroPendente = true; requestAnimationFrame(mover); }
    }, { passive: true });
    document.addEventListener("pointerleave", () => {
      if (atual) { atual.style.transform = ""; atual = null; }
    });
  }

  /* Rolagem: progresso, topo, parallax do hero e das imagens */
  const imagensParallax = CONFIG.parallaxImagens
    ? [...document.querySelectorAll(CONFIG.parallaxImagens)]
    : [];
  let heroVisivel = true;
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver((entradas) => { heroVisivel = entradas[0].isIntersecting; })
      .observe(hero);
  }

  function aplicarParallax(agora) {
    const y = window.scrollY;
    if (fundoHero && heroVisivel && y < window.innerHeight * 1.3) {
      const deslocamento = Math.min(y * CONFIG.fatorParallax, CONFIG.tetoParallax);
      const zoom = CONFIG.escalaHero + Math.sin(agora / 9000) * 0.02;
      fundoHero.style.transform =
        `translate3d(0, ${deslocamento.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
    }
    if (conteudoHero && heroVisivel && y < window.innerHeight) {
      conteudoHero.style.transform = `translate3d(0, ${(-y * 0.055).toFixed(1)}px, 0)`;
      conteudoHero.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.85)).toFixed(3);
    }
    imagensParallax.forEach((img) => {
      const caixa = img.getBoundingClientRect();
      if (caixa.bottom < 0 || caixa.top > window.innerHeight) return;
      const centro = (caixa.top + caixa.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.style.transform = `translate3d(0, ${(centro * -22).toFixed(1)}px, 0) scale(1.09)`;
    });
  }

  let rolagemPendente = false;
  function aoRolar() {
    if (rolagemPendente) return;
    rolagemPendente = true;
    requestAnimationFrame((agora) => {
      rolagemPendente = false;
      const y = window.scrollY;
      const maximo = document.documentElement.scrollHeight - window.innerHeight;
      barra.style.transform = `scaleX(${maximo > 0 ? Math.min(y / maximo, 1) : 0})`;
      document.documentElement.classList.toggle("rolou-pagina", y > 90);
      if (topo) topo.classList.toggle("rolou", y > 24);
      if (!reduzido) aplicarParallax(agora);
    });
  }
  window.addEventListener("scroll", aoRolar, { passive: true });
  window.addEventListener("resize", aoRolar, { passive: true });
  aoRolar();

  /* Zoom lento contínuo do fundo do hero, só enquanto ele aparece */
  if (!reduzido && fundoHero) {
    const ciclo = (agora) => {
      if (heroVisivel && !document.hidden) aplicarParallax(agora);
      requestAnimationFrame(ciclo);
    };
    requestAnimationFrame(ciclo);
  }
})();

/* ---------- Comparador antes/depois demonstrativo ----------
   Texturas ilustrativas em CSS, sem foto de cliente e sem representar
   resultado real. O controle é um slider nativo: funciona com setas
   do teclado e anuncia a posição para leitores de tela. */
(() => {
  const controle = document.getElementById("comparadorControle");
  const palco = document.querySelector(".comparador-palco");
  if (!controle || !palco) return;
  const atualizar = () => {
    palco.style.setProperty("--corte", `${controle.value}%`);
    controle.setAttribute("aria-valuetext",
      `${controle.value}% da imagem ilustrativa de antes visível`);
  };
  controle.addEventListener("input", atualizar);
  atualizar();
})();

/* ---------- Quiz rápido de procedimento ----------
   Cruza objetivo, tempo e frequência com itens reais do catálogo
   demonstrativo. Não é diagnóstico médico nem substitui a avaliação. */
function sugestaoQuiz(objetivo, tempo, frequencia) {
  if (frequencia === "pacote") {
    if (objetivo === "corpo") return "pacote-leveza";
    if (objetivo === "olhar") return "pacote-olhar";
    return "pacote-renova";
  }
  if (objetivo === "pele-limpa") {
    if (tempo === "curto") return AVALIACAO.id;
    if (tempo === "medio") return "peeling-suave";
    return "limpeza-pele";
  }
  if (objetivo === "vico") {
    if (tempo === "curto") return AVALIACAO.id;
    return "hidratacao-facial";
  }
  if (objetivo === "corpo") {
    if (tempo === "curto") return AVALIACAO.id;
    if (tempo === "longo") return "esfoliacao-corporal";
    return frequencia === "mensal" ? "drenagem" : "massagem-relaxante";
  }
  // olhar
  if (tempo === "curto") return "design-sobrancelha";
  if (tempo === "longo") return "lash-lifting";
  return frequencia === "mensal" ? "lash-lifting" : "design-henna";
}

(() => {
  const form = document.getElementById("formQuiz");
  const resultado = document.getElementById("quizResultado");
  const erro = document.getElementById("quizErro");
  if (!form || !resultado) return;
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const ler = (nome) => {
      const marcado = form.querySelector(`input[name="${nome}"]:checked`);
      return marcado ? marcado.value : "";
    };
    const objetivo = ler("quiz-objetivo");
    const tempo = ler("quiz-tempo");
    const frequencia = ler("quiz-frequencia");
    if (!objetivo || !tempo || !frequencia) {
      erro.textContent = "Responda às três perguntas para ver a sugestão.";
      erro.hidden = false;
      resultado.hidden = true;
      const faltante = !objetivo ? "quiz-objetivo" : !tempo ? "quiz-tempo" : "quiz-frequencia";
      form.querySelector(`input[name="${faltante}"]`).focus();
      return;
    }
    erro.hidden = true;
    const id = sugestaoQuiz(objetivo, tempo, frequencia);
    const item = buscarItem(id);
    if (!item) return;
    const duracao = item.sessoes
      ? `${item.sessoes} sessões incluídas`
      : `${item.detalhe} de atendimento`;
    const motivo = item.gratuita
      ? "Com pouco tempo disponível, o melhor começo é a avaliação gratuita: conversamos sobre sua pele e indicamos o cuidado certo, sem compromisso."
      : frequencia === "pacote"
        ? "Você quer constância, então um pacote combina com seu objetivo e já deixa as sessões organizadas."
        : "Pelo seu objetivo e pelo tempo que você tem, este é o cuidado do catálogo que melhor se encaixa para começar.";
    resultado.innerHTML = `
      <p>Sugestão para você começar:</p>
      <h3>${item.nome}</h3>
      <p class="quiz-preco">${item.gratuita ? "Gratuita (R$ 0 demonstrativo)" : formatarPreco(item.preco)} · ${duracao}</p>
      <p>${motivo}</p>
      <p>A indicação final é confirmada na avaliação presencial. Resultados variam de pessoa para pessoa.</p>
      <button type="button" class="botao botao-primario" id="quizAgendar">Pré-selecionar no agendamento</button>`;
    resultado.hidden = false;
    document.getElementById("quizAgendar").addEventListener("click", () => selecionarServico(id));
  });
})();

/* ---------- Atendimento inicial: orçamento por perguntas rápidas ----------
   Soma os preços do catálogo demonstrativo e monta a mensagem pronta
   para o WhatsApp fictício. Nada é enviado sem a cliente tocar no botão. */
(() => {
  const lista = document.getElementById("orcLista");
  const resumo = document.getElementById("orcResumo");
  const whats = document.getElementById("orcWhats");
  const copiar = document.getElementById("orcCopiar");
  const feedback = document.getElementById("orcFeedback");
  const objetivo = document.getElementById("orcObjetivo");
  const prazo = document.getElementById("orcPrazo");
  const nome = document.getElementById("orcNome");
  if (!lista || !resumo || !whats) return;

  const itens = [
    ...SERVICOS.map((s) => ({ id: s.id, nome: s.nome, preco: s.preco, detalhe: s.duracao })),
    ...PACOTES.map((p) => ({ id: p.id, nome: `Pacote ${p.nome}`, preco: p.preco, detalhe: `${p.sessoes} sessões` }))
  ];
  lista.innerHTML = itens.map((item) => `
    <label class="orc-item">
      <span class="orc-item-nome">
        <input type="checkbox" value="${item.id}" data-orc-item>
        <span>${item.nome} <small>(${item.detalhe})</small></span>
      </span>
      <strong>${formatarPreco(item.preco)}</strong>
    </label>`).join("");

  let mensagemAtual = "";
  function atualizarOrcamento() {
    const escolhidos = [...lista.querySelectorAll("[data-orc-item]:checked")]
      .map((caixa) => itens.find((item) => item.id === caixa.value))
      .filter(Boolean);
    feedback.textContent = "";
    if (escolhidos.length === 0) {
      mensagemAtual = "";
      resumo.innerHTML = "<p>Escolha pelo menos um cuidado para ver o resumo e o total demonstrativo.</p>";
      whats.href = "#";
      whats.setAttribute("aria-disabled", "true");
      whats.tabIndex = -1;
      copiar.disabled = true;
      return;
    }
    const total = escolhidos.reduce((soma, item) => soma + item.preco, 0);
    resumo.innerHTML = `
      <ul>${escolhidos.map((item) =>
        `<li><span>${item.nome} <small>(${item.detalhe})</small></span><strong>${formatarPreco(item.preco)}</strong></li>`).join("")}
      </ul>
      <p class="orc-total">Total demonstrativo: <strong>${formatarPreco(total)}</strong></p>
      <p>Valor final confirmado na avaliação, sem compromisso.</p>`;
    const linhas = [
      `Olá, Lume Estética! ${nome.value.trim() ? `Sou ${nome.value.trim()} e ` : ""}montei um orçamento pelo site:`,
      ""
    ];
    if (objetivo.value) linhas.push(`Procuro: ${objetivo.value}`);
    linhas.push("Cuidados escolhidos:");
    escolhidos.forEach((item) => linhas.push(`• ${item.nome} (${item.detalhe}) — ${formatarPreco(item.preco)}`));
    linhas.push(`Total demonstrativo: ${formatarPreco(total)}`);
    if (prazo.value) linhas.push(`Pretendo começar: ${prazo.value}`);
    linhas.push("", "Podem me orientar sobre os próximos passos? Obrigada!");
    mensagemAtual = linhas.join("\n");
    whats.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagemAtual)}`;
    whats.setAttribute("aria-disabled", "false");
    whats.removeAttribute("tabindex");
    copiar.disabled = false;
  }
  lista.addEventListener("change", atualizarOrcamento);
  [objetivo, prazo].forEach((campo) => campo.addEventListener("change", atualizarOrcamento));
  nome.addEventListener("input", atualizarOrcamento);
  copiar.addEventListener("click", async () => {
    if (!mensagemAtual) return;
    try {
      await navigator.clipboard.writeText(mensagemAtual);
      feedback.textContent = "Resumo do orçamento copiado.";
    } catch {
      feedback.textContent = "Não foi possível copiar automaticamente — o botão do WhatsApp já leva a mensagem pronta.";
    }
  });
  atualizarOrcamento();
})();

/* ---------- Internet fraca / offline + cache ----------
   Aviso honesto de conexão e registro protegido do service worker:
   só em http(s) — em file:// nada é registrado e a página segue normal. */
(() => {
  const aviso = document.getElementById("avisoConexao");
  function atualizarAvisoConexao() {
    if (!aviso) return;
    const conexao = navigator.connection || {};
    if (!navigator.onLine) {
      aviso.textContent = "Você está sem conexão. Se esta página já foi aberta neste aparelho, a versão salva continua visível; o agendamento pelo WhatsApp precisa de internet.";
      aviso.hidden = false;
    } else if (conexao.saveData || ["slow-2g", "2g"].includes(conexao.effectiveType)) {
      aviso.textContent = "Sua conexão parece fraca. Guardamos o essencial da página neste aparelho para ela abrir mais rápido das próximas vezes.";
      aviso.hidden = false;
    } else {
      aviso.hidden = true;
    }
  }
  window.addEventListener("online", atualizarAvisoConexao);
  window.addEventListener("offline", atualizarAvisoConexao);
  if (navigator.connection && navigator.connection.addEventListener) {
    navigator.connection.addEventListener("change", atualizarAvisoConexao);
  }
  atualizarAvisoConexao();

  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {
        /* sem cache desta vez: a página continua funcionando normalmente */
      });
    });
  }
})();
