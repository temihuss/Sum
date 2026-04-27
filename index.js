let num1El = document.getElementById("num1")
let num2El = document.getElementById("num2")
let resultEL = document.getElementById("result")

let num3El = document.getElementById("num3")
let num4El = document.getElementById("num4")
let num5El = document.getElementById("num5")
let messageEl = document.getElementById("lastresult")
function mySum() {

    let num1 = Number(num1El.value)
    let num2 = Number(num2El.value)

    let sum = num1 + num2

    if(num1 == num2){
        sum *= 3
        resultEL.textContent = "Sum: " + sum
    }
    else{
        resultEL.textContent = "Sum: " + sum
    }
}

function lastDigitCheck() {
    let num1 = Number(num3El.value)
    let num2 = Number(num4El.value)
    let num3 = Number(num5El.value)

    let last1 = num1 % 10
    let last2 = num2 % 10
    let last3 = num3 % 10

    if (last1 === last2 && last2 === last3) {
        messageEl.textContent = "All numbers have the same last digit ✅"
    } else {
        messageEl.textContent = "Last digits are NOT equal ❌"
    }
}

function operation(number){
    let textEl = document.getElementById("text")
    if(isNaN(number)){
        textEl.innerText = "Please Enter a number!!"
        textEl.style.color = "red"
    }
    else if(number < 0){
        textEl.innerText = ""
        document.getElementById("square").innerText = " " + number * number
        document.getElementById("root").innerText = "None"
    }

    else{
        textEl.innerText = ""
        document.getElementById("square").innerText = " None"
        document.getElementById("root").innerText = " " + Math.sqrt(number)
    }
} 


