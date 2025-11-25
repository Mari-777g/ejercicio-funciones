/**
 * TRIÁNGULO
*/
function areaTriangulo() {
    let b = parseFloat(document.getElementById("baseTri").value);
    let h = parseFloat(document.getElementById("alturaTri").value);
    let a = (b * h) / 2;
    document.getElementById("resTriangulo").innerText = "Área: " + a;
}

/**
 * PARALELOGRAMO
*/
function areaParalelogramo() {
    let b = parseFloat(document.getElementById("basePar").value);
    let h = parseFloat(document.getElementById("alturaPar").value);
    let a = b * h;
    document.getElementById("resParalelogramo").innerText = "Área: " + a;
}

/**
 * RECTANGULO
*/
function areaRectangulo() {
    let b = parseFloat(document.getElementById("baseRec").value);
    let h = parseFloat(document.getElementById("alturaRec").value);
    let a = b * h;
    document.getElementById("resRectangulo").innerText = "Área: " + a;
}

/**
 * CUADRADO
*/
function areaCuadrado() {
    let lado = parseFloat(document.getElementById("ladoCuad").value);
    let a = Math.pow(lado, 2);
    document.getElementById("resCuadrado").innerText = "Área: " + a;
}

/**
 * ROMBO
*/
function areaRombo() {
    let D = parseFloat(document.getElementById("Drombo").value);
    let d = parseFloat(document.getElementById("drombo").value);
    let a = (D * d) / 2;
    document.getElementById("resRombo").innerText = "Área: " + a;
}

/**
 * COMETA
*/
function areaCometa() {
    let D = parseFloat(document.getElementById("Dcometa").value);
    let d = parseFloat(document.getElementById("dcometa").value);
    let a = (D * d) / 2;
    document.getElementById("resCometa").innerText = "Área: " + a;
}

/**
 * Trapecio
*/
function areaTrapecio() {
    let B = parseFloat(document.getElementById("Btrap").value);
    let b = parseFloat(document.getElementById("btrap").value);
    let h = parseFloat(document.getElementById("htrap").value);
    let a = ((B + b) * h) / 2;
    document.getElementById("resTrapecio").innerText = "Área: " + a;
}

/**
 * Circulo
*/
function areaCirculo() {
    let r = parseFloat(document.getElementById("radioCir").value);
    let a = Math.PI * Math.pow(r, 2);
    document.getElementById("resCirculo").innerText = "Área: " + a.toFixed(2);
}
