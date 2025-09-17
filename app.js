let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numerodeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    
    if (numerodeUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste el número secreto en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}. ¡Felicidades!`);
        document.getElementById('reiniciar').removeAttribute('disabled');

    } else {
        //El usuario no acertó.
        if (numerodeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'El número secreto es menor');
        }else{
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    //Si ya se sortearon todos los números
    if(listaNumerosSorteados.length === numeroMaximo){
        asignarTextoElemento('p', 'Se han sorteado todos los números. Reinicia el juego para volver a jugar.');
    } else{
        //Si el número ya fue sorteado, volver a generar
        if(listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();

        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}
function limpiarCaja(){
   document.querySelector('#valorUsuario').value = '';

}
function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto!!');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo} :)`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalos de números
    condicionesIniciales();
    //Deshabilitar el botón de reiniciar
    document.querySelector('#reiniciar').setAttribute('disabled', true);
}

condicionesIniciales();