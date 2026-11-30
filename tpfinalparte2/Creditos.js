class Creditos {
  constructor(fondoCreditos, pj, intervaloFrame = 150) {
    this.fondoCreditos = fondoCreditos;
    this.pj = pj;
    this.intervaloFrame = intervaloFrame;
    this.velocidadPersonaje = 3;
    this.velocidadTexto = 1.5;



    this.reiniciar();
  }
  reiniciar() {
    this.tiempoFondo = 0;
    this.tiempoInicial = millis();
    this.posXPersonaje = -100;
    this.posYTexto = 50;
    this.personajeDetenido = false;
    this.esperandoEnCentro = false;
    this.tiempoDetenidoInicio = 0;
  }

  actualizar() {
    this.tiempoFondo++;
    let tiempoActual = millis() - this.tiempoInicial;
    if (tiempoActual >= 20000) {
      this.tiempoInicial = millis();
      this.tiempoFondo = 0;
      tiempoActual = 0;
    }

    if (!this.personajeDetenido) {
      if (this.posXPersonaje < 300) {
        this.posXPersonaje += this.velocidadPersonaje;
      } else {
        if (!this.esperandoEnCentro) {
          this.tiempoDetenidoInicio = millis();
          this.esperandoEnCentro = true;
        }
        let tiempoEnEspera = millis() - this.tiempoDetenidoInicio;
        if (tiempoEnEspera >= 7000) {
          this.personajeDetenido = true;
        }
      }
    } else {
      this.posXPersonaje += this.velocidadPersonaje;
    }
    if (this.posYTexto < 500) {
      this.posYTexto += this.velocidadTexto;
    }
  }
  dibujar() {
    let tiempoActual = millis() - this.tiempoInicial;
    push();
    imageMode(CORNER);


    let x = -(this.tiempoFondo * 1.5) % width;
    if (this.fondoCreditos) {
      image(this.fondoCreditos, x, 0, width, height);
      image(this.fondoCreditos, x + width, 0, width, height);
    }

    if (this.posXPersonaje < width + 100 && this.pj && this.pj.length > 0) {
      let frameResultado = floor ((tiempoActual / this.intervaloFrame) % this.pj.length);
      let imgActual = this. pj[frameResultado];
      if (imgActual) {
        image(imgActual, this.posXPersonaje, 200, imgActual.width / 3, imgActual.height / 3);
      }
    }

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(18);
    text("Iara Denise Grossutti, Trinidad Lima ", width / 2, this.posYTexto);

    textSize(14);
    text("Presione ENTER para volver al inicio ", width / 2, height -25);
    pop();
  }
}
