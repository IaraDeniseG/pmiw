
// Iara Denise Grossutti Legajo: 126986/8     video: https://www.youtube.com/watch?v=tu_PC68ANuA
// Trinidad Lima Legajo: 125610/1             video: https://www.youtube.com/watch?v=WZfZiQ7NXJ4

//clase
let juego

  //recursos
  let imgCuchillo;
let imgFondo;
let imgPjDer;
let imgPjIzq;
let imgCorazon;
let imgLlave;
let imgMenu;
let imgPerdio;
let imgGano;
let cancionJuego;

let fondoCreditos;
let pj = [];
let cantidadFramesPj = 4;

function preload() {
  imgCuchillo = loadImage('assets/cuchillo.png');
  imgFondo = loadImage('assets/fondo.png');
  imgPjDer = loadImage('assets/der.png');
  imgPjIzq = loadImage('assets/izq.png');
  imgCorazon = loadImage('assets/corazon.png');
  imgLlave = loadImage('assets/llave.png');
  imgMenu = loadImage('assets/menu.png');
  imgPerdio = loadImage('assets/perdio.png');
  imgGano = loadImage('assets/gano.png');

  fondoCreditos = loadImage('assets/fondocreditos.png');
  for (let i =0; i < cantidadFramesPj; i ++) {
    pj[i] = loadImage ('assets/pj_'+ i +'.png');
  }
  cancionJuego = loadSound('assets/musica.mp3');
}
function setup() {
  createCanvas(800, 400);
  juego = new Minijuego(10, imgCuchillo, imgFondo, imgPjDer, imgPjIzq, imgCorazon, imgMenu, imgPerdio, imgGano, fondoCreditos, pj, imgLlave, cancionJuego);
}


function draw() {
  background(200);
  juego.actualizar();
  juego.dibujar();
}
function mousePressed() {
  juego.botonPresionado(mouseX, mouseY);
}
function keyPressed() {
  juego.teclaPresionada(keyCode);
}
