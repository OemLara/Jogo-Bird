// scoreboard.js
const scoreboard = { // Objeto que representa o placar do jogo
    color:"black", // Cor de fundo do placar
    colorText:"white", // Cor do texto no placar
    width: 320, // Largura do placar (igual à largura do canvas)
    height: 50, // Altura do placar
    name:"IFRJ Bird", // Nome do jogo ou título exibido no placar
    draw(){ // Método para desenhar o placar no canvas
        eCtx.fillStyle = this.color; // Define a cor de preenchimento para o fundo do placar
        eCtx.fillRect(0,0,this.width,this.height); // Desenha o retângulo de fundo do placar
        eCtx.fillStyle = this.colorText; // Define a cor de preenchimento para o texto
        eCtx.font= "20px Fantasy"; // Define a fonte e o tamanho para o título do jogo
        eCtx.textBaseline = "middle"; // Alinha a linha de base do texto ao meio
        eCtx.textAlign = "center"; // Alinha o texto ao centro horizontalmente
        eCtx.fillText(this.name, 160,25); // Desenha o nome do jogo no centro do placar
        // Adiciona a exibição da vida do pássaro
        // Apenas desenha o texto das vidas se bird.life for maior que 0
        if (bird.life > 0) { //
            eCtx.font= "15px Arial"; // Define a fonte e o tamanho para as vidas
            eCtx.textAlign = "left"; // Alinha o texto das vidas à esquerda
            eCtx.fillText("Vidas: " + bird.life, 10, 25); // Desenha a quantidade de vidas
            }
        // Adiciona a exibição da pontuação
        eCtx.font = "15px Arial"; // Define a fonte e o tamanho para a pontuação
        eCtx.textAlign = "right"; // Alinha o texto da pontuação à direita
        eCtx.fillText("Pontos: " + score, this.width - 10, 25); // Desenha a pontuação
        }
    }