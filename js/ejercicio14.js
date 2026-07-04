function calcular() {
    let cd = document.getElementById("cd").value;
    let nma = document.getElementById("nma");
    let nme = document.getElementById("nme");
    let pr = document.getElementById("pr");

    let arreglo = cd.split(",");
    let numeros = arreglo.map(Number);

    if(numeros.some(isNaN)){
        alert("Ingrese únicamente números separados por comas.");
    }else{
        let maximo = Math.max(...numeros);
        let minimo = Math.min(...numeros);

        let suma = numeros.reduce((acc, valor) => acc + valor, 0);
        let promedio = suma / numeros.length;

        nma.value = maximo;
        nme.value = minimo;
        pr.value = promedio;
    }
}