const deck = document.querySelector(".deck");
const botaoProximo = document.querySelector("#proximo");

botaoProximo.addEventListener("click", () => {
  deck.appendChild(deck.firstElementChild);
});



const botaoanterior = document.querySelector("#anterior");

botaoanterior.addEventListener("click", () => {
  deck.prepend(deck.lastElementChild);
});

const elemento = document.querySelector("#digitando");
const frase = elemento.textContent;
let letras = 0;

elemento.textContent = "";

function digitar() {
  letras++;
  elemento.textContent = frase.substring(0, letras);

  if (letras < frase.length) {
    setTimeout(digitar, 80);
  } else {
    setTimeout(apagar, 2000);
  }
}

function apagar() {
  letras--;
  elemento.textContent = frase.substring(0, letras);

  if (letras > 0) {
    setTimeout(apagar, 40);
  } else {
    setTimeout(digitar, 500);
  }
}

digitar();