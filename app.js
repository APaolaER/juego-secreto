//Juego de adivina el núme,ro con enlaces a HTML
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

condicionesIniciales();

//Función que recibe tipo de etiqueta y acción a aplicar en esa etiqueta
function asignarTextoElemento(elemento, texto)
{
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

//Función que verifica si el número proporcionado por el usuario es igual, mayor o menor
function verificarIntento()
{
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); 

    if (numeroDeUsuario === numeroSecreto)
    {
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else
    {
        //El usuario no acerto
        if (numeroDeUsuario < numeroSecreto)
        {
            asignarTextoElemento('p','El número secreto es mayor!');
        }
        else
        {
            asignarTextoElemento('p','El número secreto es menor!');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

//Función que limpia el espacio donde el usuario introduce el número
function limpiarCaja()
{
    document.querySelector('#valorUsuario').value = '';
}

//Función que genera el número secreto
function generarNumeroSecreto() 
{
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    //Si ya se sortearon todos los números
    if(listaNumerosSorteados.length == numeroMaximo)
    {
        asignarTextoElemento('p','Ya se sortearon todos los número posibles');
    }
    else
    {
        //Si el número generado esta incluido en la lista
        if(listaNumerosSorteados.includes(numeroGenerado))
        {
            return generarNumeroSecreto();
        }
        else
        {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

//Función para empezar un nuevo juego
function reiniciarJuego()
{
    //Limpiar caja
    limpiarCaja();
    //Llamar a condiciones iniciales
    condicionesIniciales();
    //Deshabilitar botón nuevo juego
    document.getElementById('reiniciar').setAttribute('disabled','true');
}

//Función para regresar a parametros iniciales
function condicionesIniciales()
{
    //Cambia el titulo de la etiqueta H1
    asignarTextoElemento('h1', "Juego del número Secreto!");

    //Cambia el contenido del parrafo (etiqueta p)
    asignarTextoElemento('p', `Por favor indica un número del 1 al ${numeroMaximo}`);

    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

