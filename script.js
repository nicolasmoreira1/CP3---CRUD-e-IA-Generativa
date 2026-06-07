var filmes = ["Interestelar", "Clube da Luta", "Parasita"];

function mostrar(id) {
  document.getElementById(id).style.display = "block";
}

function esconder(id) {
  document.getElementById(id).style.display = "none";
}

function renderizar() {
  var lista = document.getElementById("lista");
  lista.innerHTML = "";

  for (var i = 0; i < filmes.length; i++) {
    var li = document.createElement("li");

    var span = document.createElement("span");
    span.className = "nome-filme";
    span.textContent = filmes[i];

    var divAcoes = document.createElement("div");
    divAcoes.className = "acoes";

    var btnEditar = document.createElement("button");
    btnEditar.className = "btn-editar";
    btnEditar.textContent = "Editar";
    btnEditar.setAttribute("data-index", i);
    btnEditar.onclick = abrirEdicao;

    var btnRemover = document.createElement("button");
    btnRemover.className = "btn-remover";
    btnRemover.textContent = "Remover";
    btnRemover.setAttribute("data-index", i);
    btnRemover.onclick = remover;

    divAcoes.appendChild(btnEditar);
    divAcoes.appendChild(btnRemover);
    li.appendChild(span);
    li.appendChild(divAcoes);
    lista.appendChild(li);
  }
}

function fazerLogin() {
  var usuario = document.getElementById("usuario").value;
  var senha = document.getElementById("senha").value;
  var erroLogin = document.getElementById("erro-login");

  if (usuario === "" || senha === "") {
    erroLogin.textContent = "Preencha todos os campos.";
    return;
  }

  if (usuario === "aluno" && senha === "fiap2025") {
    esconder("tela-login");
    mostrar("tela-lista");
    erroLogin.textContent = "";
  } else {
    erroLogin.textContent = "Usuário ou senha incorretos.";
  }
}

function sair() {
  esconder("tela-lista");
  mostrar("tela-login");
  document.getElementById("usuario").value = "";
  document.getElementById("senha").value = "";
}

function adicionarNoFim() {
  var valor = document.getElementById("novo-item").value.trim();
  if (valor === "") {
    document.getElementById("erro-item").textContent = "O campo não pode estar vazio.";
    return;
  }
  filmes.push(valor);
  document.getElementById("novo-item").value = "";
  document.getElementById("erro-item").textContent = "";
  renderizar();
}

function adicionarNoInicio() {
  var valor = document.getElementById("novo-item").value.trim();
  if (valor === "") {
    document.getElementById("erro-item").textContent = "O campo não pode estar vazio.";
    return;
  }
  filmes.unshift(valor);
  document.getElementById("novo-item").value = "";
  document.getElementById("erro-item").textContent = "";
  renderizar();
}

function remover(event) {
  var index = parseInt(event.target.getAttribute("data-index"));
  filmes.splice(index, 1);
  renderizar();
}

function abrirEdicao(event) {
  var index = parseInt(event.target.getAttribute("data-index"));
  var lista = document.getElementById("lista");
  var item = lista.children[index];

  var span = item.querySelector(".nome-filme");
  var divAcoes = item.querySelector(".acoes");

  var input = document.createElement("input");
  input.type = "text";
  input.className = "input-edicao";
  input.value = filmes[index];

  var btnSalvar = document.createElement("button");
  btnSalvar.className = "btn-editar";
  btnSalvar.textContent = "Salvar";
  btnSalvar.onclick = function() {
    var novoValor = input.value.trim();
    if (novoValor !== "") {
      filmes[index] = novoValor;
    }
    renderizar();
  };

  var btnCancelar = document.createElement("button");
  btnCancelar.className = "btn-remover";
  btnCancelar.textContent = "Cancelar";
  btnCancelar.onclick = renderizar;

  item.replaceChild(input, span);
  divAcoes.innerHTML = "";
  divAcoes.appendChild(btnSalvar);
  divAcoes.appendChild(btnCancelar);
}

esconder("tela-lista");

document.getElementById("btn-entrar").onclick = fazerLogin;
document.getElementById("btn-sair").onclick = sair;
document.getElementById("btn-inicio").onclick = adicionarNoInicio;
document.getElementById("btn-fim").onclick = adicionarNoFim;

renderizar();