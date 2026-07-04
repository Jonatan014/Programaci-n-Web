function convertir() {
    let km = document.getElementById("km").value;
    let millas = document.getElementById("millas");

    if(km === "" || isNaN(km) || km<1){
        alert("Por favor, ingresa un número válido.");
    } else{
        let kilometros = parseFloat(km);
        let m = kilometros * 0.621371;

        millas.value = m + "mi";
    }
}