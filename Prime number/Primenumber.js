function prime() {
   let a =  parseInt(document.getElementById("num1").value);
  let flag = true;
  
  for(let i = 2; i < a; i++) {
    if(a % i == 0) {
      flag = false;
    }
  }

if(flag==true){
  document.getElementById("prime").innerHTML ="This is prime number"
}else{
  document.getElementById("prime").innerHTML ="This is not prime number"
}
}