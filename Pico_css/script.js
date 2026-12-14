const dadosIniciais = [
  { id: 1, categoria: "Trabalho", descricao: "Enviar relatório semanal", prazo: "2026-12-12", prioridade: "Alta", concluida: false },
  { id: 2, categoria: "Estudos", descricao: "Revisar documentação do Pico CSS", prazo: "2026-12-13", prioridade: "Alta", concluida: true },
  { id: 3, categoria: "Casa", descricao: "Pagar conta de energia", prazo: "2026-12-15", prioridade: "Média", concluida: false },
  { id: 4, categoria: "Saúde", descricao: "Marcar consulta de rotina", prazo: "2026-12-18", prioridade: "Baixa", concluida: false },
  { id: 5, categoria: "Pessoal", descricao: "Organizar arquivos do notebook", prazo: "2026-12-20", prioridade: "Baixa", concluida: true },
  { id: 6, categoria: "Estudos", descricao: "Comparar Bootstrap e Tailwind", prazo: "2026-12-22", prioridade: "Média", concluida: false }
];

let tarefas = [];
let filtroAtual = "todas";

const categoria = document.getElementById("categoria");
const descricao = document.getElementById("descricao");
const prazo = document.getElementById("prazo");
const prioridade = document.getElementById("prioridade");
const botaoAdicionar = document.getElementById("adicionar");
const resultado = document.getElementById("resultado");
const lista = document.getElementById("lista");
const totalTarefas = document.getElementById("totalTarefas");
const limparTudo = document.getElementById("limparTudo");
const botoesFiltro = document.querySelectorAll(".filtro-btn");

botaoAdicionar.addEventListener("click", () => {
  const cat = categoria.value;
  const desc = descricao.value.trim();
  const data = prazo.value;
  const prio = prioridade.value;

  if (cat === "" || desc === "" || data === "" || prio === "") {
    resultado.textContent = "Preencha todas as informações!";
    return;
  }

  const novaTarefa = {
    id: Date.now(),
    categoria: cat,
    descricao: desc,
    prazo: data,
    prioridade: prio,
    concluida: false
  };

  tarefas.push(novaTarefa);

  categoria.value = "";
  descricao.value = "";
  prazo.value = "";
  prioridade.value = "";
  resultado.textContent = "Tarefa adicionada com sucesso!";

  salvar();
  renderizar();
});

botoesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoesFiltro.forEach((b) => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    filtroAtual = btn.dataset.filtro;
    renderizar();
  });
});

function renderizar() {
  lista.innerHTML = "";

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtroAtual === "pendentes") return !tarefa.concluida;
    if (filtroAtual === "concluidas") return tarefa.concluida;
    return true;
  });

  tarefasFiltradas.forEach((tarefa) => {
    const item = document.createElement("li");
    item.classList.add(tarefa.prioridade.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
    if (tarefa.concluida) item.classList.add("concluida");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.concluida;
    checkbox.addEventListener("change", () => {
      alternarConclusao(tarefa.id);
    });

    const texto = document.createElement("span");
    const dataFormatada = tarefa.prazo.split("-").reverse().join("/");
    texto.textContent = `[${tarefa.categoria}] ${tarefa.descricao} • Até ${dataFormatada} (${tarefa.prioridade})`;

    const remover = document.createElement("button");
    remover.textContent = "Excluir";
    remover.addEventListener("click", () => {
      removerTarefa(tarefa.id);
    });

    item.append(checkbox, texto, remover);
    lista.appendChild(item);
  });

  const pendentes = tarefas.filter((t) => !t.concluida).length;
  totalTarefas.textContent = `Pendentes: ${pendentes} | Total: ${tarefas.length}`;
}

function alternarConclusao(id) {
  tarefas = tarefas.map((tarefa) =>
    tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
  );
  salvar();
  renderizar();
}

function removerTarefa(id) {
  tarefas = tarefas.filter((tarefa) => tarefa.id !== id);
  salvar();
  renderizar();
}

limparTudo.addEventListener("click", () => {
  tarefas = [];
  salvar();
  renderizar();
  resultado.textContent = "Todas as tarefas foram removidas!";
});

function salvar() {
  localStorage.setItem("gerenciadorTarefas", JSON.stringify(tarefas));
}

function carregar() {
  const dados = localStorage.getItem("gerenciadorTarefas");
  if (dados) {
    try {
      const carregadas = JSON.parse(dados);
      tarefas = Array.isArray(carregadas) && carregadas.length > 0 ? carregadas : dadosIniciais;
    } catch {
      tarefas = dadosIniciais;
    }
  } else {
    tarefas = dadosIniciais;
  }
  salvar();
  renderizar();
}

carregar();
