function convertir() {
    let ed = document.getElementById("ed").value;
    let dt = document.getElementById("dt");

    if(ed === "" || isNaN(ed) || ed<0){
        alert("Por favor, ingresa un número válido.");
    } else{
        if(ed<18){
            dt.value = "No Puedes Votar";
        } else{
            dt.value = "Puedes Votar";
        }
    }
}