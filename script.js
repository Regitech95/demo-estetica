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
  { id: "pacote-renova", nome: "Renova", precoDe: 407, preco: 329, destaque: false,
    descricao: "Para quem quer começar a cuidar da pele com constância.",
    itens: ["3 limpezas de pele profunda", "Avaliação inicial incluída", "Orientação de rotina em casa"] },
  { id: "pacote-leveza", nome: "Leveza", precoDe: 556, preco: 449, destaque: true,
    descricao: "O queridinho de quem vive com sensação de corpo pesado.",
    itens: ["4 drenagens linfáticas corporais", "1 massagem relaxante de presente", "Horários prioritários na agenda"] },
  { id: "pacote-olhar", nome: "Olhar em dia", precoDe: 270, preco: 219, destaque: false,
    descricao: "Sobrancelha sempre desenhada, sem precisar lembrar todo mês.",
    itens: ["6 designs de sobrancelha", "1 design com henna incluído", "Lembrete de retorno pelo WhatsApp"] }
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
const campoData = document.getElementById("campoData");
const campoHorario = document.getElementById("campoHorario");
const campoNome = document.getElementById("campoNome");
const campoObs = document.getElementById("campoObs");
const formErro = document.getElementById("formErro");
const resumoEl = document.getElementById("resumo");

let categoriaAtiva = "Todos";

/* ---------- Serviços ---------- */
function renderizarFiltros() {
  const categorias = ["Todos", ...new Set(SERVICOS.map((s) => s.categoria))];
  filtrosEl.innerHTML = categorias
    .map((cat) => `<button type="button" class="filtro${cat === categoriaAtiva ? " ativo" : ""}" data-categoria="${cat}" aria-pressed="${cat === categoriaAtiva}">${cat}</button>`)
    .join("");
  filtrosEl.querySelectorAll(".filtro").forEach((botao) => {
    botao.addEventListener("click", () => {
      categoriaAtiva = botao.dataset.categoria;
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
function renderizarPacotes() {
  document.getElementById("gradePacotes").innerHTML = PACOTES.map((p) => `
    <article class="cartao-pacote${p.destaque ? " destaque" : ""}">
      ${p.destaque ? `<span class="selo-destaque">Mais escolhido</span>` : ""}
      <h3>Pacote ${p.nome}</h3>
      <p>${p.descricao}</p>
      <ul>${p.itens.map((item) => `<li>${item}</li>`).join("")}</ul>
      <div class="pacote-preco">
        <span class="de">${formatarPreco(p.precoDe)}</span>
        <strong>${formatarPreco(p.preco)}</strong>
        <span>parcelável no cartão — condições no agendamento</span>
      </div>
      <button type="button" class="botao ${p.destaque ? "botao-primario" : "botao-secundario"}" data-agendar="${p.id}">Quero este pacote</button>
    </article>`).join("");

  document.querySelectorAll("#gradePacotes [data-agendar]").forEach((botao) => {
    botao.addEventListener("click", () => selecionarServico(botao.dataset.agendar));
  });
}

/* ---------- Agendamento ---------- */
function preencherOpcoesServico() {
  const opcoesServicos = SERVICOS
    .map((s) => `<option value="${s.id}">${s.nome} — ${formatarPreco(s.preco)} (${s.duracao})</option>`)
    .join("");
  const opcoesPacotes = PACOTES
    .map((p) => `<option value="${p.id}">Pacote ${p.nome} — ${formatarPreco(p.preco)}</option>`)
    .join("");
  campoServico.innerHTML = `
    <option value="">Escolha um serviço ou pacote…</option>
    <optgroup label="Serviços">${opcoesServicos}</optgroup>
    <optgroup label="Pacotes">${opcoesPacotes}</optgroup>`;
}

function buscarItem(id) {
  const servico = SERVICOS.find((s) => s.id === id);
  if (servico) return { nome: servico.nome, preco: servico.preco, detalhe: servico.duracao };
  const pacote = PACOTES.find((p) => p.id === id);
  if (pacote) return { nome: `Pacote ${pacote.nome}`, preco: pacote.preco, detalhe: "pacote" };
  return null;
}

function selecionarServico(id) {
  campoServico.value = id;
  atualizarResumo();
  document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
  campoData.focus({ preventScroll: true });
}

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
  if (!item) {
    resumoEl.classList.remove("visivel");
    resumoEl.innerHTML = "";
    return;
  }
  let texto = `Você escolheu <strong>${item.nome}</strong> — ${formatarPreco(item.preco)}`;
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
    `Serviço: ${item.nome} (${formatarPreco(item.preco)})`,
    `Data de preferência: ${formatarDataBR(campoData.value)}`,
    `Horário de preferência: ${campoHorario.value.replace(":", "h")}`
  ];
  if (obs) linhas.push(`Observações: ${obs}`);
  linhas.push("", "Podem confirmar a disponibilidade? Obrigada!");

  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join("\n"))}`;
  window.open(url, "_blank", "noopener");
});

[campoServico, campoData, campoHorario].forEach((campo) => {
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
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    menuBotao.setAttribute("aria-expanded", "false");
  });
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
configurarDataMinima();
atualizarHorarios();
