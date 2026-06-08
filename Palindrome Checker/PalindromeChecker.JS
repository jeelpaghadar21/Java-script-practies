function plaindrome() {
  let name = document.getElementById("Check").value;
  let reverse = name.split("").reverse().join("");

  if (name == reverse) {
    document.getElementById("palindrome").innerHTML = "This is Palindrome";
  } else {
    document.getElementById("palindrome").innerHTML = "This is not Palindrome";
  }
}
