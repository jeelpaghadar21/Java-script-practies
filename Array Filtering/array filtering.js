function filterNumbers() {
  let input = document.getElementById("numbers").value;

  let numbers = input.split(",").map(Number);

  let evenNumbers = numbers.filter(function (num) {
    return num % 2 === 0;
  });

  let oddNumbers = numbers.filter(function (num) {
    return num % 2 !== 0;
  });

  document.getElementById("original").innerHTML = "Original Array: " + numbers;

  document.getElementById("even").innerHTML = "Even Numbers: " + evenNumbers;

  document.getElementById("odd").innerHTML = "Odd Numbers: " + oddNumbers;
}
