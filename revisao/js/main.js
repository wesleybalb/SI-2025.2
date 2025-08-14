import Bola  from "./bola.js";
import renderizaBola from "./dom.js";

// parãmetros iniciais da bola
const raio = 25
const velocidade = 10
const cor = '#981345'
const px = 10;
const py = 10;

// criando a bola

const bola = new Bola (cor, raio, px, py, velocidade)

// inicialização da bola na tela

renderizaBola(bola, 'bola')

// criando eventos

document.querySelector("body").addEventListener('keydown', (e)=>{
    if(e.key == "ArrowUp"){
        bola.moveUP()
        renderizaBola(bola, "bola")
    }
    if(e.key == "ArrowRight"){
        bola.moveRight()
        renderizaBola(bola, "bola")
    }
    if(e.key == "ArrowDown"){
        bola.moveDown()
        renderizaBola(bola, "bola")
    }
    if(e.key == "ArrowLeft"){
        bola.moveLeft()
        renderizaBola(bola, "bola")
    }
})
