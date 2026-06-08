function INRtoUSD(){
    let INR = document.getElementById("INR").value;
    let USD = INR * 96.86
    document.getElementById("USD").value = USD 

}
function USDtoINR(){
    let USD = document.getElementById("USD").value;
    let INR = USD / 96.86
    document.getElementById("INR").value = INR
}