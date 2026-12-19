function calculator(a, b, operation) {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let result;
    if(operation === "addition") {
        result = addition(a, b);
    } else if(operation === "subtraction") { 
        result = subtraction(a, b);
    } else if(operation === "multiplication") {
        result = multiplication(a, b);
    } else if(operation === "division") {
        result = division(a, b);
    }
    document.getElementById("result").innerHTML = "Result: " + result;
}