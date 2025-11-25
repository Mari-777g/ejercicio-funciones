/**
 * CUBO
 */
function volumenCubo() {
    let l = parseFloat(document.getElementById("ladoCubo").value);
    let v = Math.pow(l, 3);
    document.getElementById("resCubo").innerText = "Volumen: " + v;
}

/**
 *  PARALELEPÍPEDO 
 */

function volumenParalelepipedo() {
    let l = parseFloat(document.getElementById("largoPar").value);
    let b = parseFloat(document.getElementById("anchoPar").value);
    let h = parseFloat(document.getElementById("altoPar").value);
    let v = l * b * h;
    document.getElementById("resParalelepipedo").innerText = "Volumen: " + v;
}

/**
 * CILINDRO
 */
function volumenCilindro() {
    let r = parseFloat(document.getElementById("radioCil").value);
    let h = parseFloat(document.getElementById("alturaCil").value);
    let v = Math.PI * Math.pow(r, 2) * h;
    document.getElementById("resCilindro").innerText = "Volumen: " + v.toFixed(2);
}

/**
 * ESFERA
 */
function volumenEsfera() {
    let r = parseFloat(document.getElementById("radioEsf").value);
    let v = (4 / 3) * Math.PI * Math.pow(r, 3);
    document.getElementById("resEsfera").innerText = "Volumen: " + v.toFixed(2);
}

/**
 * Cono 
 */
function volumenCono() {
    let r = parseFloat(document.getElementById("radioCono").value);
    let h = parseFloat(document.getElementById("alturaCono").value);
    let v = (1 / 3) * Math.PI * Math.pow(r, 2) * h;
    document.getElementById("resCono").innerText = "Volumen: " + v.toFixed(2);
}
