function toCelsius() {
  let c = document.getElementById("c").value;

  let fehranite = ((c - 32) * 5) / 9;

  document.getElementById("f").value = fehranite;
}

function toFahrenheit() {
  let f = document.getElementById("f").value;

  let celcius = (f * 9) / 5 + 32;

  document.getElementById("c").value = celcius;
}
