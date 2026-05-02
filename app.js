document.addEventListener("DOMContentLoaded", function () {

  const input = document.getElementById("input-tarefa");
  const lista = document.getElementById("lista");

  let tarefas = [];

try {
  tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
} catch (e) {
  tarefas = [];
}

  function renderizar() {
    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
      const li = document.createElement("li");

      li.innerHTML = `
        <span class="${tarefa.concluida ? 'concluida' : ''}">
          ${tarefa.texto}
        </span>
        <button>X</button>
      `;

      li.querySelector("span").onclick = () => {
        tarefas[index].concluida = !tarefas[index].concluida;
        salvar();
      };

      li.querySelector("button").onclick = (e) => {
        e.stopPropagation();
        tarefas.splice(index, 1);
        salvar();
      };

      li.querySelector("span").ondblclick = () => {
        const novoTexto = prompt("Editar tarefa:", tarefa.texto);
        if (novoTexto) {
          tarefas[index].texto = novoTexto;
          salvar();
        }
      };

      lista.appendChild(li);
    });

    atualizarContador();
  }

  window.adicionarTarefa = function () {
    if (input.value.trim() === "") return;

    tarefas.push({
      texto: input.value,
      concluida: false
    });

    input.value = "";
    salvar();
  };

  function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    renderizar();
  }

  function atualizarContador() {
    document.getElementById("contador").textContent =
      tarefas.length + " tarefas";
  }

  window.filtrar = function (tipo) {
    const lis = document.querySelectorAll("li");

    lis.forEach((li, index) => {
      const tarefa = tarefas[index];

      if (tipo === "todas") li.style.display = "flex";
      if (tipo === "pendentes") {
        li.style.display = tarefa.concluida ? "none" : "flex";
      }
      if (tipo === "concluidas") {
        li.style.display = tarefa.concluida ? "flex" : "none";
      }
    });
  };

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      adicionarTarefa();
    }
  });

  renderizar();
});