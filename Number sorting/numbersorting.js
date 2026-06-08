const numbers = [];
function sorting() {
  let x = document.getElementById("num").value;

  numbers.push(x);
  document.getElementById("array").innerHTML = numbers;
  let acsending = numbers.sort(function (a, b) {
    return a - b;
  });
  document.getElementById("acsending").innerHTML =
    "acsending value:" + acsending;

  let descending = numbers.sort(function (a, b) {
    return b - a;
  });
  document.getElementById("descending").innerHTML = "descending value:" + descending;
}
