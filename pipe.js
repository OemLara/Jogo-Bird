// pipe.js
class Pipe{
    imageFilePipeUp="./img/pipeup_1.png"; // Caminho para o arquivo de imagem do cano superior
    imageFilePipeDown="./img/pipedown_1.png"; // Caminho para o arquivo de imagem do cano inferior
    imagePipeUp; // Objeto Image para o cano superior
    imagePipeDown; // Objeto Image para o cano inferior
    width = 30; // Largura do cano
    pipeGap = 90; // Define o espaço vertical entre os canos superior e inferior
    pipeTopOffset = 50; // Offset do topo do canvas onde os canos começam a ser desenhados

    constructor(x,y){
        this.imagePipeUp = new Image(); // Cria um novo objeto Image para o cano superior
        this.imagePipeUp.src = this.imageFilePipeUp; // Define a fonte para a imagem do cano superior
        this.imagePipeDown = new Image(); // Cria um novo objeto Image para o cano inferior
        this.imagePipeDown.src = this.imageFilePipeDown; // Define a fonte para a imagem do cano inferior
        this.x = x; // Posição X inicial do cano (borda direita do canvas)
        this.y = y; // A posição Y agora representa a altura da parte inferior do cano superior
        this.passed = false; // Sinalizador para rastrear se o pássaro passou por este cano
    }

    draw(){
        // Desenha o cano superior
        // O cano superior se estende do topo (considerando pipeTopOffset) até this.y
        // Retângulo de origem: (0, 300 - this.y, 26, this.y) do pipeup_1.png (assumindo a folha de sprite)
        // Retângulo de destino: (this.x, this.pipeTopOffset, this.width, this.y) no canvas
        eCtx.drawImage(this.imagePipeUp, 0, 300 - this.y, 26, this.y, this.x, this.pipeTopOffset, this.width, this.y); //

        // Desenha o cano inferior
        // O cano inferior começa após o cano superior + pipeGap
        // Sua altura é o restante da tela após o gap e o cano superior
        const bottomPipeY = this.pipeTopOffset + this.y + this.pipeGap; //
        const bottomPipeHeight = eCanvas.height - bottomPipeY; //
        eCtx.drawImage(this.imagePipeDown, 0, 0, 26, bottomPipeHeight, this.x, bottomPipeY, this.width, bottomPipeHeight); //

        this.x--; // Move o cano para a esquerda
    }
}