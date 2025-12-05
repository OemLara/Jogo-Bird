// canvas.js
// Seleciona o elemento canvas do DOM
const eCanvas = document.querySelector("canvas"); //
// Obtém o contexto de renderização 2D do canvas
const eCtx = eCanvas.getContext("2d"); //

// Função para configurar as dimensões do canvas
function setup(){ //
    eCanvas.width = 320; // Define a largura fixa do canvas para melhor controle das colisões
    eCanvas.height = 440; // Define a altura fixa do canvas
}
// Chama a função setup para configurar o canvas ao carregar o script
setup(); //