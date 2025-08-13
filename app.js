let amigos = []

const sendButton = document.querySelector(".button-add")
const sortearButton = document.querySelector(".button-draw")
const listaAmigos = document.getElementById("listaAmigos")
const resultado = document.getElementById("resultado")

function agregarAmigo(nombre){
    if (nombre.trim().length==0) {
        alert("El nombre no puede estar vacio")
        return
    }

    amigos.push(nombre)
}

function mostrarHtmlAmigos(){
    listaAmigos.innerHTML = ""

    amigos.forEach(amigos => {
        const li = document.createElement("li")
        li.textContent = amigos
        listaAmigos.appendChild(li)
    })
}

function limpiarListaAmigos(){
    listaAmigos.innerHTML = ""
}

function sortearAmigo() {
    limpiarListaAmigos()
    if (amigos.length === 0) {
        alert("No hay amigos para sortear.");
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length);
    let nombre = amigos[indice];
    
    resultado.innerHTML = "";
    const li = document.createElement("li");
    li.textContent = `El amigo sorteado es: ${nombre}`;
    resultado.appendChild(li);
}




sendButton.addEventListener("click",()=>{
    if(resultado.textContent){
        resultado.innerHTML=""
        amigos =[]
    }

    let inputValue = document.getElementById("amigo").value
    agregarAmigo(inputValue)
    mostrarHtmlAmigos()
    document.getElementById("amigo").value = ""
})

