function calculateTip() {
  let bill = Number(document.getElementById("bill").value);

  let tipPercent = Number(document.getElementById("tip").value);

  let tipAmount = (bill * tipPercent) / 100;

  let total = bill + tipAmount;

  document.getElementById("result").innerHTML =
    "Tip = " + tipAmount + "<br>Total = " + total;
}
