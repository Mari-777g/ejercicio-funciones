// solidas.js
// Funciones para calcular volúmenes de sólidos.

function volumenCubo(l) {
  return Math.pow(l, 3);
}

function volumenParalelepipedo(l, b, h) {
  return l * b * h;
}

function volumenCilindro(r, h) {
  return Math.PI * Math.pow(r, 2) * h;
}

function volumenEsfera(r) {
  return (4 / 3) * Math.PI * Math.pow(r, 3);
}

function volumenCono(r, h) {
  return (1 / 3) * Math.PI * Math.pow(r, 2) * h;
}

const figurasSolidas = [
  { nombre: "Cubo", inputs: ["l"], formula: "Volumen = l × l × l", fn: volumenCubo },
  { nombre: "Paralelepípedo", inputs: ["l","b","h"], formula: "Volumen = l × b × h", fn: volumenParalelepipedo },
  { nombre: "Cilindro", inputs: ["r","h"], formula: "Volumen = π × r² × h", fn: volumenCilindro },
  { nombre: "Esfera", inputs: ["r"], formula: "Volumen = 4/3 × π × r³", fn: volumenEsfera },
  { nombre: "Cono", inputs: ["r","h"], formula: "Volumen = 1/3 × π × r² × h", fn: volumenCono }
];
