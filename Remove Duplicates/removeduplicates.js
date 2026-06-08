function removeDuplicates() {
  let input = document.getElementById("numbers").value;

  let numbers = input.split(",");

  numbers = numbers.map((item) => item.trim());

  let uniqueArray = [...new Set(numbers)];

  document.getElementById("result").innerHTML =
    "Array Without Duplicates: " + uniqueArray.join(", ");
}
