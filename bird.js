// bird.js
class Bird{
    x= 100; // Posição X inicial do pássaro
    y= 100; // Posição Y inicial do pássaro
    size= 25; // Tamanho do pássaro (largura e altura para desenho)
    velocity=0.5; // Velocidade vertical atual do pássaro
    gravity=0.2; // Gravidade aplicada à velocidade do pássaro
    flapVelocity=5; // Velocidade para cima quando o pássaro bate as asas (não diretamente usada, velocity é definida para -3 na função flap)
    life=3; // Número inicial de vidas para o pássaro
    #image; // Campo privado para armazenar a imagem do pássaro
    imageFile="./img/bird.png"; // Caminho para o arquivo de imagem do pássaro
    flapSoundFile="./wav/flap.wav"; // Caminho para o arquivo de som de bater as asas
    dieSoundFile='./wav/die.wav'; // Caminho para o arquivo de som de morte
    hitSoundFile='./wav/hit.wav'; // Caminho para o arquivo de som de acerto
    gameOverSoundFile='./wav/gameover.wav'; // Caminho para o arquivo de som de game over
    pointSoundFile='./wav/point.wav'; // Caminho para o arquivo de som de ponto
    flapSound; // Objeto Audio para o som de bater as asas
    dieSound; // Objeto Audio para o som de morte
    hitSound; // Objeto Audio para o som de acerto
    gameOverSound; // Objeto Audio para o som de game over
    pointSound; // Objeto Audio para o som de ponto
    frames=0; // Contador para quadros de animação para alternar entre as imagens do pássaro

    constructor(){
        this.#image = new Image(); // Cria um novo objeto Image
        this.#image.src = this.imageFile; // Define a fonte da imagem do pássaro
        this.flapSound = new Audio(); // Cria um novo objeto Audio para o som de bater as asas
        this.flapSound.src = this.flapSoundFile; // Define a fonte para o som de bater as asas
        this.dieSound = new Audio(); // Cria um novo objeto Audio para o som de morte
        this.dieSound.src = this.dieSoundFile; // Define a fonte para o som de morte
        this.hitSound = new Audio(); // Cria um novo objeto Audio para o som de acerto
        this.hitSound.src = this.hitSoundFile; // Define a fonte para o som de acerto
        this.gameOverSound = new Audio(); // Cria um novo objeto Audio para o som de game over
        this.gameOverSound.src = this.gameOverSoundFile; // Define a fonte para o som de game over
        this.pointSound = new Audio(); // Cria um novo objeto Audio para o som de ponto
        this.pointSound.src = this.pointSoundFile; // Define a fonte para o som de ponto
    }

    draw(){
        // Calcula qual quadro da animação do pássaro exibir
        let i = Math.round(this.frames/5); //
        // Desenha a imagem do pássaro, alternando entre os quadros para animação
        // Retângulo de origem: (180*i, 0, 140, 145) da folha de sprite
        // Retângulo de destino: (this.x, this.y, this.size, this.size) no canvas
        eCtx.drawImage(this.#image,180*i,0,140,145,this.x,this.y,this.size,this.size);      //
        this.y+=this.velocity; // Atualiza a posição Y do pássaro com base na velocidade
        this.velocity+=this.gravity; // Aplica a gravidade à velocidade
        this.frames++; // Incrementa o contador de quadros
        if (this.frames == 40) // Redefine os quadros após um ciclo de animação completo (40 quadros, 8 quadros por imagem de pássaro * 5 imagens)
            this.frames = 0;     //
    }

    flap(){
        this.velocity=-3; // Define a velocidade para cima para um bater de asas
        this.flapSound.play(); // Toca o som de bater as asas
    }

    die(){
        this.life--; // Decrementa a vida do pássaro
        this.dieSound.play(); // Toca o som de morte
    }

    hit(){
        this.life--; // Decrementa a vida do pássaro
        this.hitSound.play(); // Toca o som de acerto
    }
}