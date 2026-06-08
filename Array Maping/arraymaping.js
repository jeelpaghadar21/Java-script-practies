function doubleNumbers() {
  let input = document.getElementById("numbers").value;

  let numbers = input.split(",").map(Number);

  let doubled = numbers.map(function (num) {
    return num * 2;
  });

  document.getElementById("result").innerHTML =
    "Doubled Array" + doubled.join(",");
}
