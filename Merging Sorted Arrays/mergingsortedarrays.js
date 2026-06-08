a = [1,3,5,7];
b = [2,4,6,8];

function merge() {
  let merge = a.concat(b).sort((a, b) => a - b);
  document.getElementById("res").innerHTML = "merge number: " + merge
  
}
