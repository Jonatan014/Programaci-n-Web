function convertir() {
    let valorCelsius = document.getElementById("celsius").value;
    let cajaFahrenheit = document.getElementById("fahrenheit");
    let mensajeError = document.getElementById("mensajeError");

    if (valorCelsius === "" || isNaN(valorCelsius)) {
        mensajeError.style.display = "block"; 
        cajaFahrenheit.value = ""; 
    } else {
        mensajeError.style.display = "none"; 

        let gradosC = parseFloat(valorCelsius);
        let gradosF = (gradosC * 9/5) + 32;

        cajaFahrenheit.value = gradosF + "°F";
    }
}