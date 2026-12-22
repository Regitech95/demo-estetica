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

  // Etapa de pagamento demonstrativa antes de confirmar pelo WhatsApp.
  abrirPagamentoDemo(item.preco,
    () => {
      const finais = [...linhas];
      if (window.formaPagamentoDemo) finais.splice(finais.length - 2, 0, `Pagamento: ${window.formaPagamentoDemo}`);
      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(finais.join("\n"))}`;
      window.open(url, "_blank", "noopener");
    },
    () => { window.formaPagamentoDemo = ""; document.getElementById("formAgendar").reset(); atualizarHorarios(); atualizarResumo(); });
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

/* ---------- Pagamento demonstrativo ----------
   Simulação visual de checkout: nenhum pagamento real é processado,
   nenhum dado de cartão sai desta página ou fica armazenado.
   Em produção, o pagamento entra por um provedor reconhecido
   (gateway de Pix/cartão), sem armazenar cartão no site. */
const pagamentoDemo = { total: 0, forma: "pix", aoEnviarWhats: null, aoNovoPedido: null };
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
  const modal = document.getElementById("pgto-modal");
  if (!modal.open) modal.showModal();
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
  document.getElementById("pgto-numero-pedido").textContent =
    "DEMO-" + Math.floor(100000 + Math.random() * 900000);
  document.getElementById("pgto-forma-resumo").textContent = rotulo;
  document.getElementById("pgto-total-resumo").textContent = pgtoMoeda(pagamentoDemo.total);
  // Limpa os campos do cartão de teste assim que a simulação termina.
  ["pgto-cartao-numero", "pgto-cartao-nome", "pgto-cartao-validade", "pgto-cartao-cvv"]
    .forEach((id) => { document.getElementById(id).value = ""; });
  document.getElementById("pgto-etapa").hidden = true;
  document.getElementById("pgto-confirmacao").hidden = false;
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

