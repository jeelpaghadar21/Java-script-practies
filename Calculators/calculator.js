function add(){
    let a =  parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);

    let c = a+b ;

    document.getElementById("result").innerHTML = "Addition Of Two Number:-  " + c ;
}
function subtract(){
    let a = parseInt(document.getElementById("num1").value);
    let b= parseInt(document.getElementById("num2").value);

    let c = a-b ;

    document.getElementById("result").innerHTML ="Subtraction of Two Number:-  " + c ;
}   

function multiply(){
    let a = parseInt(document.getElementById("num1").value);
    let b= parseInt(document.getElementById("num2").value);

    let c = a*b ;

    document.getElementById("result").innerHTML ="Subtraction of Two Number:-  " + c ;
}

function divide(){
    let a = parseInt(document.getElementById("num1").value);
    let b= parseInt(document.getElementById("num2").value);

    let c = a/b ;

    document.getElementById("result").innerHTML ="Subtraction of Two Number:-  " + c ;
}