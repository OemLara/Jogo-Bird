// game.js
// Função para obter uma posição Y aleatória para o cano
function getRandomPipeY() { //
    const pipeTopOffset = 50; // Offset do topo, deve ser o mesmo que em pipe.js
    const pipeGap = 90; // Espaço entre o cano superior e inferior, deve ser o mesmo que em pipe.js
    const minPipeY = 80; // Altura mínima do cano superior
    // A altura máxima do cano superior é calculada para garantir espaço para o cano inferior
    // e o offset do topo, evitando que os canos fiquem muito altos ou baixos.
    const maxPipeY = eCanvas.height - pipeTopOffset - pipeGap - 80; // 80 é a altura mínima do cano inferior

    // Retorna um número inteiro aleatório entre minPipeY e maxPipeY (inclusive)
    return Math.floor(Math.random() * (maxPipeY - minPipeY + 1)) + minPipeY; //
}

let pipes = []; // Array para armazenar todos os objetos de canos ativos
let pipeGenerationCounter = 0; // Contador para controlar a frequência de geração de canos
const PIPE_GEN_INTERVAL = 150; // Intervalo (em quadros) em que novos canos são gerados
let score = 0; // Pontuação do jogador

// Função para redefinir o estado do jogo
function resetGame() { //
    bird.x = 100; // Redefine a posição X do pássaro
    bird.y = 100; // Redefine a posição Y do pássaro
    bird.velocity = 0.5; // Redefine a velocidade vertical do pássaro
    pipes = []; // Limpa todos os canos existentes
    // Adiciona um cano inicial fora da tela à direita para o jogo começar
    pipes.push(new Pipe(eCanvas.width, getRandomPipeY())); //
    pipeGenerationCounter = 0; // Redefine o contador de geração de canos
    score = 0; // Redefine a pontuação
}

// Função principal do loop do jogo
function play(){ //
    scoreboard.draw(); // Desenha o placar
    sky.draw(); // Desenha o fundo do céu
    bird.draw(); // Desenha o pássaro e atualiza sua posição

    pipeGenerationCounter++; // Incrementa o contador de geração de canos
    // Verifica se é hora de gerar um novo cano
    if (pipeGenerationCounter >= PIPE_GEN_INTERVAL) { //
        pipes.push(new Pipe(eCanvas.width, getRandomPipeY())); // Adiciona um novo cano na borda direita do canvas
        pipeGenerationCounter = 0; // Redefine o contador
    }

    // Itera sobre os canos de trás para frente para removê-los com segurança
    for (let i = pipes.length - 1; i >= 0; i--) { //
        let currentPipe = pipes[i]; // Obtém o cano atual
        currentPipe.draw(); // Desenha o cano atual e o move

        // Se o cano estiver completamente fora da tela para a esquerda, remove-o
        if (currentPipe.x + currentPipe.width < 0) { //
            pipes.splice(i, 1); // Remove o cano do array
        }

        // Verifica se o pássaro passou com sucesso pelo cano
        if (bird.x > currentPipe.x + currentPipe.width && !currentPipe.passed) { //
            score++; // Incrementa a pontuação
            bird.pointSound.play(); // Toca o som de ponto
            currentPipe.passed = true; // Marca o cano como passado
        }

        // Condição de colisão para o pássaro atingir as bordas superior ou inferior do céu
        // bird.y > (eCanvas.height - bird.size) verifica se o pássaro atinge a parte inferior do canvas
        // bird.y < scoreboard.height verifica se o pássaro atinge o topo (área do placar)
        if (bird.y > (eCanvas.height - bird.size) || bird.y < scoreboard.height) { //
            bird.die(); // O pássaro morre
            if (bird.life > 0) { // Se ainda houver vidas, redefine o jogo
                resetGame(); //
            }
        }

        // Colisão com os canos
        const pipeTopOffset = 50; // Deve ser consistente com pipe.js
        const pipeGap = 90; // Deve ser consistente com pipe.js

        // Verifica a sobreposição horizontal entre o pássaro e o cano
        if ( //
            bird.x < currentPipe.x + currentPipe.width && //
            bird.x + bird.size > currentPipe.x //
        ) { //
            // Colisão com o cano superior
            if (bird.y < pipeTopOffset + currentPipe.y) { //
                bird.hit(); // O pássaro acerta
                if (bird.life > 0) { // Se ainda houver vidas, redefine o jogo
                    resetGame(); //
                }
            }
            // Colisão com o cano inferior
            else if (bird.y + bird.size > pipeTopOffset + currentPipe.y + pipeGap) { //
                bird.hit(); // O pássaro acerta
                if (bird.life > 0) { // Se ainda houver vidas, redefine o jogo
                    resetGame(); //
                }
            }
        }
    }

    // Continua o loop do jogo se o pássaro tiver vidas restantes
    if (bird.life > 0) { //
        requestAnimationFrame(play); // Solicita o próximo quadro de animação
    } else {
        // Estado de "Game Over"
        eCtx.fillStyle = "rgba(0, 0, 0, 0.45)"; // Overlay preto semi-transparente
        eCtx.fillRect(0, 0, eCanvas.width, eCanvas.height); // Desenha o overlay sobre todo o canvas
        eCtx.fillStyle = "white"; // Cor do texto
        eCtx.font = "50px Fantasy"; // Estilo da fonte
        eCtx.textAlign = "center"; // Centraliza o texto horizontalmente
        eCtx.textBaseline = "middle"; // Centraliza o texto verticalmente
        eCtx.fillText("GAME OVER", eCanvas.width / 2, eCanvas.height / 2); // Exibe "GAME OVER"
        bird.gameOverSound.play(); // Toca o som de game over
    }
}

let bird = new Bird(); // Cria um novo objeto Bird
pipes.push(new Pipe(eCanvas.width, getRandomPipeY())); // Adiciona o primeiro cano quando o jogo começa
// Adiciona um ouvinte de evento de clique para fazer o pássaro bater as asas
document.addEventListener('click', (e) => { bird.flap()}); //
play(); // Inicia o loop do jogo