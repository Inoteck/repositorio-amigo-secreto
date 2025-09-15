// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos =[];
function agregarAmigo(){
    const inputAmigo = document.getElementById("amigo");
    const nombreAmigo = inputAmigo.value.trim(); //Elimina espacios al inicio y al final del texto ingresado.
    if (nombreAmigo === '') {
        alert('Por favor, ingresa un nombre válido.');
        return; //Frena la ejecución
    }
    if (amigos.includes(nombreAmigo)) { 
        alert('Este amigo ya está en la lista.');
        return;
    }
    amigos.push(nombreAmigo);
    inputAmigo.value = '';

    actualizarLista();
}

function actualizarLista() {
    const lista = document.getElementById('listaAmigos');
    
    lista.innerHTML = ''; //Borra conttenido en la lista

    for(let i = 0; i<amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert('No hay amigos');
        return;
    }
    const indiceAleatorio = Math.floor(Math.random() * amigos.length); //número aleatorio entre 0 y array
    const amigoSeleccionado = amigos[indiceAleatorio]; //Obtiene un indice aleatorio
    const resultado = document.getElementById('resultado');
    resultado.textContent = `El amigo seleccionado es: ${amigoSeleccionado}`;
}