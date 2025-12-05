const skyImage = new Image();
skyImage.src = "./img/sky.png";
skyImage.onload = () => {
}
const sky = {
    width: 800,
    height: 400,
    draw() {
        eCtx.drawImage(skyImage, 0, 50, this.width, this.height);
    }
};