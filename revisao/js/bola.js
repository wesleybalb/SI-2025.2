export default class Bola {
    constructor(cor, raio, x, y, velocidade,)  {
        this.cor = cor;
        this.raio = raio;
        this.x = x;
        this.y = y;
        this.velocidade = velocidade;
    }

    // move() {
    //     this.x += this.velocidade.x;
    //     this.y += this.velocidade.y;

    //     // Verifica se a bola atingiu as bordas da tela
    //     if (this.x + this.raio > window.innerWidth || this.x - this.raio < 0) {
    //         this.velocidade.x *= -1; // Inverte a direção horizontal
    //     }
    //     if (this.y + this.raio > window.innerHeight || this.y - this.raio < 0) {
    //         this.velocidade.y *= -1; // Inverte a direção vertical
    //     }
    // }

    moveUP() {
        this.y -= this.velocidade;
        
        if(this.y <= 0){
            this.y += this.velocidade;

        }
        
    }

    moveDown(){
        this.y += this.velocidade;
    }

    moveRight() {
        this.x += this.velocidade;

    }

    moveLeft() {
        this.x -= this.velocidade;  
    }

}