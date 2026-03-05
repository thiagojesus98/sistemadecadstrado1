// =========================
// CLASSE (POO)
// =========================

class Usuario {

constructor(id, nome, idade){

this.id = id
this.nome = nome
this.idade = idade

}

}

// =========================
// VARIÁVEIS
// =========================

let usuarios = JSON.parse(localStorage.getItem("usuarios")) || []

let editandoId = null

const nomeInput = document.getElementById("nome")
const idadeInput = document.getElementById("idade")

const listaUsuarios = document.getElementById("listaUsuarios")
const contador = document.getElementById("contador")

const btnSalvar = document.getElementById("btnSalvar")
const btnOrdenar = document.getElementById("btnOrdenar")
const btnLimpar = document.getElementById("btnLimpar")
const btnTema = document.getElementById("btnTema")

const filtroNome = document.getElementById("filtroNome")
const buscarNome = document.getElementById("buscarNome")
const btnBuscar = document.getElementById("btnBuscar")

// =========================
// SALVAR USUÁRIO
// =========================

btnSalvar.addEventListener("click", salvarUsuario)

function salvarUsuario(){

const nome = nomeInput.value.trim()
const idade = Number(idadeInput.value)

if(nome === "" || idade <= 0){

return

}

if(editandoId !== null){

usuarios = usuarios.map(u => {

if(u.id === editandoId){

return { ...u, nome, idade }

}

return u

})

editandoId = null

}else{

const novoUsuario = new Usuario(Date.now(), nome, idade)

usuarios.push(novoUsuario)

}

salvarStorage()

renderizarUsuarios()

limparFormulario()

}

// =========================
// RENDERIZAR USUÁRIOS
// =========================

function renderizarUsuarios(lista = usuarios){

listaUsuarios.innerHTML = ""

lista.forEach(usuario => {

const card = document.createElement("div")

card.classList.add("card")

card.innerHTML = `

<div class="card-info">

${usuario.nome} - ${usuario.idade} anos

</div>

<div class="card-botoes">

<button class="btn-editar" onclick="editarUsuario(${usuario.id})">Editar</button>

<button class="btn-excluir" onclick="excluirUsuario(${usuario.id})">Excluir</button>

</div>

`

listaUsuarios.appendChild(card)

})

contador.innerText = "Total de usuários: " + lista.length

}

// =========================
// EXCLUIR
// =========================

function excluirUsuario(id){

usuarios = usuarios.filter(u => u.id !== id)

salvarStorage()

renderizarUsuarios()

}

// =========================
// EDITAR
// =========================

function editarUsuario(id){

const usuario = usuarios.find(u => u.id === id)

nomeInput.value = usuario.nome
idadeInput.value = usuario.idade

editandoId = id

}

// =========================
// ORDENAR POR IDADE
// =========================

btnOrdenar.addEventListener("click", () => {

usuarios.sort((a,b) => a.idade - b.idade)

renderizarUsuarios()

})

// =========================
// FILTRO AUTOMÁTICO
// =========================

filtroNome.addEventListener("input", () => {

const texto = filtroNome.value.toLowerCase()

const filtrados = usuarios.filter(u =>

u.nome.toLowerCase().includes(texto)

)

renderizarUsuarios(filtrados)

})

// =========================
// BUSCAR POR BOTÃO
// =========================

btnBuscar.addEventListener("click", () => {

const texto = buscarNome.value.toLowerCase()

const resultado = usuarios.filter(u =>

u.nome.toLowerCase().includes(texto)

)

renderizarUsuarios(resultado)

})

// =========================
// LIMPAR TODOS
// =========================

btnLimpar.addEventListener("click", () => {

const confirmar = confirm("Deseja apagar todos os usuários?")

if(confirmar){

usuarios = []

salvarStorage()

renderizarUsuarios()

}

})

// =========================
// TEMA DARK / LIGHT
// =========================

btnTema.addEventListener("click", () => {

document.body.classList.toggle("dark")

const tema = document.body.classList.contains("dark")

localStorage.setItem("tema", tema)

})

function carregarTema(){

const tema = localStorage.getItem("tema")

if(tema === "true"){

document.body.classList.add("dark")

}

}

// =========================
// LOCAL STORAGE
// =========================

function salvarStorage(){

localStorage.setItem("usuarios", JSON.stringify(usuarios))

}

// =========================
// LIMPAR FORMULÁRIO
// =========================

function limparFormulario(){

nomeInput.value = ""
idadeInput.value = ""

}

// =========================
// INICIALIZAÇÃO
// =========================

carregarTema()

renderizarUsuarios()