let grupos = [0, 0, 0, 0];
let terminou = false;

function sortear() {
    if (terminou) return;
    
    let numero = Math.floor(Math.random() * 4);

    if(grupos[numero] >= 10){
        return sortear();
    }

    grupos[numero]++;

    document.getElementById("g1").innerHTML = grupos[0];
    document.getElementById("g2").innerHTML = grupos[1];
    document.getElementById("g3").innerHTML = grupos[2];
    document.getElementById("g4").innerHTML = grupos[3];


    if (grupos[numero == 10]) {
        terminou = true;
            
    document.getElementById(resultado).innerText = "Grupo" + (numero + 1) + "venceu!";
    terminou = true;
    
    document.getElementById("sortear").disabled = true;

    }else{
        document.getElementById(resultado).innerText = "Grupo" + (numero + 1) + "recebeu uma pessoa!";
    }
}