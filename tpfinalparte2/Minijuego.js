class Minijuego {
  constructor(cantidadCuchillos, imgCuchillo, imgFondo, imgPjDer, imgPjIzq, imgCorazon, ImgMenu, imgPerdio, ImgGano, fondoCreditos, pj, imgLlave, cancionJuego) {
    //minijuegojuego
    this.cantidadCuchillos = cantidadCuchillos;
    this.imgCuchillo = imgCuchillo;
    this.imgFondo = imgFondo;
    this.imgCorazon = imgCorazon;
    this.imgPjDer = imgPjDer;
    this.imgPjIzq = imgPjIzq;
    this.imgLlave = imgLlave;

    this.crearCuchillos();
    this.crearPersonaje();
    this.crearLlave();
    //pantallas
    this.imgMenu = imgMenu;
    this.estado = "MENU"
      this.imgPerdio = imgPerdio;
    this.imgGano = imgGano;
    //creditos
    this.fondoCreditos = fondoCreditos;
    this.pj = pj;

    this.creditos =new Creditos(this.fondoCreditos, this.pj);

    this.cancionJuego = cancionJuego;
    this.reiniciar();
  }

  reiniciar() {
    this.gano = false;
    this.crearCuchillos();
    this.crearPersonaje();
    this.crearLlave();
  }
  //pantallas
  iniciarPartida() {
    this.reiniciar();
    this.estado = "JUEGO";

    if (this.cancionJuego && this.cancionJuego.isLoaded()) {
      this.cancionJuego.stop();
      this.cancionJuego.loop();
    }
  }
  iniciarCreditos() {
    this.creditos.reiniciar();
    this.estado = "CREDITOS";
  }
  actualizar() {
    if (this.estado === "JUEGO") {
      this.actualizarJuego();

      if (this.personaje.vidas<= 0) {
        this.estado = "PERDIO";
        this.detenerMusica();
      } else if (this.gano) {
        this.estado = "GANO";
        this.detenerMusica();
      }
    } else if (this.estado === "CREDITOS") {
      this.creditos.actualizar();
    }
  }
  detenerMusica() {
    if (this.cancionJuego && this.cancionJuego.isPlaying()) {
      this.cancionJuego.stop();
    }
  }
  //juego
  actualizarJuego() {
    for (let i= 0; i <this.cuchillos.length; i++) {
      this.cuchillos[i].mover();
    }

    if (!this.llave.activa && millis() - this.ultimoTiempoLlave >=this.intervaloLlave) {
      this.llave.aparecer();
      this.ultimoTiempoLlave = millis();
    }
    this.llave.caer();
    if (this.llave.colisiona(this.personaje)) {
      this.llave.ocultar();
      this.gano = true;
      return;
    }
    this.controlarColision();
  }
  //pantallas
  dibujar() {
    if (this.estado === "MENU") {
      this.dibujarMenu();
    } else if (this.estado === "JUEGO") {
      this.dibujarJuego();
    } else if (this.estado === "PERDIO") {
      this.dibujarPerdio();
    } else if (this.estado === "GANO") {
      this.dibujarGano();
    } else if (this.estado === "CREDITOS") {
      this.dibujarCreditos();
    }
  }

  dibujarMenu() {
    push();
    imageMode (CORNER);
    image(this.imgMenu, 0, 0, width, height);
    pop();
  }

  //minijuego
  dibujarJuego() {
    push();
    imageMode (CORNER);
    image(this.imgFondo, 0, 0, width, height);
    pop();
    this.personaje.dibujar();
    this.llave.dibujar();
    for (let i=0; i< this.cuchillos.length; i++) {
      this.cuchillos[i].dibujar();
    }
    for (let i = 0; i < this.personaje.vidas; i++) {
      let xCorazon = 30 + (i * 40);
      let yCorazon = 30;
      imageMode(CENTER);
      image(this.imgCorazon, xCorazon, yCorazon, 30, 30);
    }
  }
  dibujarCreditos() {
    this.creditos.dibujar();
  }
  //minijuego
  crearCuchillos() {
    this.cuchillos = [] ;
    for (let i=0; i< this.cantidadCuchillos; i++) {
      this.cuchillos[i] = new Cuchillo(i*80 + 40, random (-200, 0), this.imgCuchillo);
    }
  }

  crearPersonaje() {
    this.personaje = new Personaje(width/2, 350, this.imgPjDer, this.imgPjIzq);
  }
  crearLlave() {
    this.llave = new Llave(width/2, -30, this.imgLlave);
    this.intervaloLlave = 5000;
    this.ultimoTiempoLlave = millis();
  }
  dibujarPerdio() {
    push();
    imageMode (CORNER);
    image(this.imgPerdio, 0, 0, width, height);
    pop();
  }
  dibujarGano() {
    push();
    imageMode (CORNER);
    image(this.imgGano, 0, 0, width, height);
    pop();
  }
  controlarColision() {
    for (let i=0; i< this.cuchillos.length; i++) {
      let c = this.cuchillos[i];
      if (this.personaje.colisiona(c)) {
        this.personaje.perderVida();
        c.posY = random (-200, 0);
        c.posX = random (width);

        //if (this.personaje.vidas <= 0) {
        //  console.log("GAME OVER");
        //}
      }
    }
  }
  //teclas y botones
  botonPresionado(mx, my) {
    if (this.estado === "MENU") {
      if (mx > 602 && mx < 602 + 166 && my > 160 && my < 160 + 25) {
        this.iniciarPartida();
      }
      if (mx > 602 && mx < 602 + 166 && my > 195 && my < 195 + 25) {
        this.iniciarCreditos();
        // rect(602, 160, 166, 25);
        // rect(602, 195, 166, 25);
      }
    } else if (this.estado === "PERDIO" || this.estado === "GANO" ) {
      if (mx > 320 && mx < 320 + 164 && my > 339 && my < 339 + 39) {
        this.reiniciar();
        this.estado = "MENU";

        //rect(320, 339, 164, 39);
      }
    }
  }

  teclaPresionada(keyCode) {
    if (this.estado  === "JUEGO" && this.personaje) {
      this.personaje.teclaPresionada(keyCode);
    } else if (this.estado === "CREDITOS") {
      if (keyCode === ENTER) {
        this.estado = "MENU";
      }
    }
  }
}
