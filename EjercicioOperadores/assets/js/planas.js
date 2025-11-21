// planas.js
// Funciones para calcular áreas de figuras planas.
// Todas devuelven Number (resultado) y esperan parámetros numéricos positivos.

function areaTriangulo(b, h) {
  return (b * h) / 2;
}

function areaParalelogramo(b, h) {
  return b * h;
}

function areaRectangulo(b, a) {
  return b * a;
}

function areaCuadrado(a) {
  return Math.pow(a, 2);
}

function areaRombo(D, d) {
  return (D * d) / 2;
}

function areaCometa(D, d) {
  return (D * d) / 2;
}

function areaTrapecio(B, b, h) {
  return ((B + b) * h) / 2;
}

function areaCirculo(r) {
  return Math.PI * Math.pow(r, 2);
}

// Exponer un objeto con metadatos (útil si quieres listarlas dinámicamente)
const figurasPlanas = [
  { nombre: "Triángulo", inputs: ["b","h"], formula: "Área = (b × h) / 2", fn: areaTriangulo },
  { nombre: "Paralelogramo", inputs: ["b","h"], formula: "Área = b × h", fn: areaParalelogramo },
  { nombre: "Rectángulo", inputs: ["b","a"], formula: "Área = b × a", fn: areaRectangulo },
  { nombre: "Cuadrado", inputs: ["a"], formula: "Área = a²", fn: areaCuadrado },
  { nombre: "Rombo", inputs: ["D","d"], formula: "Área = (D × d) / 2", fn: areaRombo },
  { nombre: "Cometa", inputs: ["D","d"], formula: "Área = (D × d) / 2", fn: areaCometa },
  { nombre: "Trapecio", inputs: ["B","b","h"], formula: "Área = ((B + b) × h) / 2", fn: areaTrapecio },
  { nombre: "Círculo", inputs: ["r"], formula: "Área = π × r²", fn: areaCirculo }
];
