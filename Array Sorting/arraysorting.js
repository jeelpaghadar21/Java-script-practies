function getNumbers() {
  let input = document.getElementById("numbers").value;

  return input.split(",").map(Number);
}

function sortAscending() {
  let numbers = getNumbers();

  numbers.sort(function (a, b) {
    return a - b;
  });

  document.getElementById("result").innerHTML =
    "Ascending Order: " + numbers.join(", ");
}

function sortDescending() {
  let numbers = getNumbers();

  numbers.sort(function (a, b) {
    return b - a;
  });

  document.getElementById("result").innerHTML =
    "Descending Order: " + numbers.join(", ");
}
