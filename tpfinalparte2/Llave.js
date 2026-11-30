class Llave {
  constructor(posX, posY, imgLlave) {
    this.posX = posX;
    this.posY = posY;
    this.imgLlave = imgLlave
      this.velocidad = 3;
    this.radio = 25;
    this.activa =false;
  }

  aparecer() {
    this.posX = random (40, width - 40);
    this.posY = -30;
    this.activa = true;
  }

  ocultar() {
    this.activa = false;
    this.posY = -100;
  }

  caer() {
    if (!this.activa) return;

    this.posY += this.velocidad;

    if (this.posY > height + 40) {
      this.ocultar();
    }
  }

  dibujar() {
    if (!this.activa || !this.imgLlave) return;
    push();
    imageMode(CENTER);
    image(this.imgLlave, this.posX, this.posY, 30, 40);
    pop();
  }
  colisiona(personaje) {
    if (!this.activa) return false;
    let distancia = dist(this.posX, this.posY, personaje.posX, personaje.posY);
    return distancia < this.radio + personaje.radio;
  }
}
