const numbers = [];

function smalllarge() {
  let x = Number(document.getElementById("num").value);

  numbers.push(x);

  document.getElementById("arrays").innerHTML = "Array Values: " + numbers;

  let ascending = numbers.sort(function (a, b) {
    return a - b;
  });

  let small = ascending[0];

  document.getElementById("small").innerHTML = "Small Number: " + small;

  let large = ascending[ascending.length - 1];

  document.getElementById("large").innerHTML = "Large Number: " + large;
}
