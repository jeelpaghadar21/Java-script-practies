const arr = [];
function cal() {
  let x = parseInt(document.getElementById("main").value);
  arr.push(x);
  document.getElementById("res").innerHTML =  JSON.stringify(arr);
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  document.getElementById("res1").innerHTML = "sum = " + sum;

  let avg = sum / arr.length;
  document.getElementById("res2").innerHTML = "avg = " + avg;
}
