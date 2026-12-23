const pantalla = document.querySelector("#pantalla");
const botones = document.querySelectorAll("button");

let actual = "0";        // número que se está escribiendo (texto)
//actual es texto para poder escribir cosas como "5." mientras tecleas.
let anterior = null;     // primer número
let operador = null;     // "+", "-", "*" o "/"
let reiniciar = false;   // true cuando el siguiente número debe empezar de cero

function actualizarPantalla() {
  pantalla.textContent = actual;
}

function calcular(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") {
    if (b === 0) return "Error";
    return a / b;
  }
}

function agregarNumero(n) {
  if (reiniciar) {
    actual = "0";
    reiniciar = false;
  }
  
  if (n === "." && actual.includes(".")) return;   // no permitir dos puntos
  //Como actual es texto
  // "7" + "3" da "73" (se pegan), no 10. 
  // Ese es el truco de por qué sirve como texto.
  if (actual === "0" && n !== ".") {
    actual = n;
  } else {
    actual = actual + n;
  }
  actualizarPantalla();
}

function elegirOperador(op) {
  if (actual === "Error") return;
  if (operador !== null && !reiniciar) {
    igual();
  }
  anterior = Number(actual);
  operador = op;
  reiniciar = true;
}

function igual() {
  if (operador === null) return;

  const resultado = calcular(anterior, Number(actual), operador);
  actual = String(resultado);
  operador = null;
  reiniciar = true;
  actualizarPantalla();
}

function limpiar() {
  actual = "0";
  anterior = null;
  operador = null;
  reiniciar = false;
  actualizarPantalla();
}

function borrar() {
  actual = actual.slice(0, -1);
  if (actual === "") actual = "0";
  actualizarPantalla();
}

// Conectar cada botón con su función
for (const boton of botones) {
  boton.addEventListener("click", () => {
    if (boton.dataset.numero !== undefined) {
      agregarNumero(boton.dataset.numero);
    } else if (boton.dataset.operador !== undefined) {
      elegirOperador(boton.dataset.operador);
    } else if (boton.dataset.accion === "igual") {
      igual();
    } else if (boton.dataset.accion === "limpiar") {
      limpiar();
    } else if (boton.dataset.accion === "borrar") {
      borrar();
    }
  });
}