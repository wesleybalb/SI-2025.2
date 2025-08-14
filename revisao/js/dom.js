export default function renderizaBola(bola, id){

    const elemento = document.querySelector(`#${id}`);
    elemento.style.width = (bola.raio * 2) + "px";
    elemento.style.height = (bola.raio * 2) + "px";
    elemento.style.top = (bola.y) + "px";
    elemento.style.left = (bola.x) + "px";
    elemento.style.background = bola.cor;
    // elemento.style.img.width = (bola.raio * 2) + "px";
}