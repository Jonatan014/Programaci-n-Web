function convertir() {
    let mxn = document.getElementById("mxn").value;
    let usd = document.getElementById("usd");

    if(mxn === "" || isNaN(mxn) || mxn<0){
        alert("Por favor, ingresa un número válido.");
    } else{
        let mxns = parseFloat(mxn);
        let usdt = mxns * 0.057;

        usd.value = usdt + "$";
    }
}