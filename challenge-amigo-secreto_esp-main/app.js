// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];


function agregarAmigo() {
const input = document.getElementById('amigo');
const nombre = input.value.trim();

if (nombre === '') {
    alert('⚠️ Por favor, ingresa un nombre antes de añadirlo.');
    return; 
}

amigos.push(nombre);
input.value = ''; 
mostrarLista();
}

function mostrarLista() {
const lista = document.getElementById('listaAmigos');
lista.innerHTML = '';

amigos.forEach((amigo) => {
    const li = document.createElement('li');
    li.textContent = amigo;
    lista.appendChild(li);
});
}

function sortearAmigo() {
const resultado = document.getElementById('resultado');  resultado.innerHTML = '';

if (amigos.length === 0) {
    alert('⚠️ La lista está vacía. Agrega al menos un nombre para sortear.');
    return;
}

  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
const amigoSecreto = amigos[indiceAleatorio];

const li = document.createElement('li');
li.textContent = `🎉 Tu amigo secreto es: ${amigoSecreto}`;
resultado.appendChild(li);
}