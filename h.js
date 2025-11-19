
function brillo(){
    let m = parseFloat(document.getElementById("inputMag").value);
    let r = document.getElementById("resMag");
    if(isNaN(m)){ r.innerHTML = "Ingresa un número"; return; }
    if(m < 0) r.innerHTML = " Extremadamente brillante";
    else if(m < 2) r.innerHTML = "Muy brillante";
    else if(m < 4) r.innerHTML = "Brillante";
    else if(m < 6) r.innerHTML = "Débil";
    else r.innerHTML = "No visible";
}

function promPlan(){
    let n = parseInt(document.getElementById("cantPlan").value);
    let datos = document.getElementById("listaPlan").value.split(",").map(Number);
    if(datos.length !== n){ document.getElementById("resPlan").innerHTML="Cantidad no coincide"; return; }

    let suma = datos.reduce((a,b)=>a+b,0);
    document.getElementById("resPlan").innerHTML = "Promedio: "+(suma/n).toFixed(2)+" mill km";
}

function crateres(){
    let d = document.getElementById("listaCrat").value.split(",").map(Number);
    let c = d.filter(x => x > 50).length;
    document.getElementById("resCrat").innerHTML = "Grandes: " + c;
}

function cuerpo(){
    let c = parseInt(document.getElementById("codCuerpo").value);
    let r = document.getElementById("resCuerpo");
    switch(c){
        case 1: r.innerHTML="Estrella"; break;
        case 2: r.innerHTML="Planeta"; break;
        case 3: r.innerHTML="Cometa"; break;
        case 4: r.innerHTML="Asteroide"; break;
        case 5: r.innerHTML="Galaxia"; break;
        default: r.innerHTML="No válido";
    }
}

function lux(){
    let noches = 0;
    let respuesta;
    do {
        let valor = Number(prompt("Ingresa nivel de luz (lux):"));
        if(!isNaN(valor) && valor < 5) noches++;
        respuesta = prompt("¿Ingresar otra medición? (si/no)").toLowerCase();
    } while(respuesta !== "no");
    document.getElementById("resLux").innerHTML = "Noche profunda: "+noches;
}
function calidadAire(){
    let n = parseInt(document.getElementById("inputAQI").value);
    let r = document.getElementById("resAire");
    if(isNaN(n)){ r.innerHTML="Ingresa un número"; return; }
    let texto="";
    if(n<=50) texto="Bueno";
    else if(n<=100) texto="Moderado";
    else if(n<=150) texto="Sensibles afectados";
    else texto="Muy peligroso";
    r.innerHTML = texto;
}

function promRuido(){
    let n = parseInt(document.getElementById("cantRuido").value);
    let valores = document.getElementById("listaRuido").value.split(",").map(Number);
    if(valores.length!==n){ document.getElementById("resRuido").innerHTML="Cantidad incorrecta"; return; }
    let suma = valores.reduce((a,b)=>a+b,0);
    document.getElementById("resRuido").innerHTML="Promedio: "+(suma/n).toFixed(2)+" dB";
}

function contarCalor(){
    let temps = document.getElementById("listaTemp").value.split(",").map(Number);
    let focos = temps.filter(x=>x>45).length;
    document.getElementById("resCalor").innerHTML = "Focos calientes: "+focos;
}

function tipoResiduo(){
    let c = parseInt(document.getElementById("codRes").value);
    let r = document.getElementById("resResiduo");
    let t="";
    switch(c){
        case 1: t="Orgánico"; break;
        case 2: t="Plástico"; break;
        case 3: t="Papel"; break;
        case 4: t="Vidrio"; break;
        default: t="no valido";
    }
    r.innerHTML = t;
}

function nivelRio(){
    let datos = document.getElementById("listaRio").value.split(",").map(Number);
    let peligrosos = datos.filter(x=>x>3).length;
    document.getElementById("resRio").innerHTML="Peligrosos: "+peligrosos;
}
function presion(){
    let s = parseInt(document.getElementById("sis").value);
    let d = parseInt(document.getElementById("dia").value);
    let r = document.getElementById("resPresion");
    if(s<120 && d<80) r.innerHTML="Normal";
    else if(s<130 && d<80) r.innerHTML="Elevada";
    else if(s<140 || d<90) r.innerHTML="HTA 1";
    else r.innerHTML="HTA 2";
}

function promTemp(){
    let n = parseInt(document.getElementById("cantTemp").value);
    let datos = document.getElementById("listaTemp2").value.split(",").map(Number);
    if(datos.length!==n){ document.getElementById("resTemp").innerHTML="Cantidad incorrecta"; return; }
    let suma = datos.reduce((a,b)=>a+b,0);
    document.getElementById("resTemp").innerHTML="Promedio: "+(suma/n).toFixed(2);
}

function contarFiebre(){
    let datos = document.getElementById("listaFiebre").value.split(",").map(Number);
    let c = datos.filter(x=>x>=38).length;
    document.getElementById("resFiebre").innerHTML="Con fiebre: "+c;
}

function triage(){
    let c = parseInt(document.getElementById("codTriage").value);
    let r = document.getElementById("resTriage");
    switch(c){
        case 1: r.innerHTML="🔴 Rojo"; break;
        case 2: r.innerHTML="🟡 Amarillo"; break;
        case 3: r.innerHTML="🟢 Verde"; break;
        case 4: r.innerHTML="🔵 Azul"; break;
        default: r.innerHTML="no válido";
    }
}

function spo2(){
    let bajos = 0;
    let respuesta;
    do {
        let valor = Number(prompt("Ingresa saturación SpO2:"));
        if(!isNaN(valor) && valor<92) bajos++;
        respuesta = prompt("¿Ingresar otra? (si/no)").toLowerCase();
    } while(respuesta!=="no");
    document.getElementById("resSpo2").innerHTML="Bajas: "+bajos;
}
