let isGameOver = false;
function addNum() {
let number = document.getElementById("numbers");
let newNum = Number(number.innerText);
number.innerText = newNum + 1;
}
  let count = 0;
function measure() {
    count = count + 1;
    return count;
}
function submit() {
timeLeft = 60;
let numberReset = document.getElementById("numbers")
numberReset.innerText = 0;
let reseted_text = document.getElementById("results");
reseted_text.innerText = null;
count = 0;
isGameOver = true;
document.getElementById("clicker").disabled = false;
}
function calculate() {
  isGameOver = false;
  document.getElementById("clicker").disabled = true;
  cps = count/60;
  let result = document.getElementById("results");
  result.innerText = ` congz you have ${cps} clicks per second`;
  return cps;
}

let timeLeft = 60;
function countdown(){
const countdown = setInterval(function () {
  timeLeft--;

  if (timeLeft < 0) {
    clearInterval(countdown);
    calculate();
  }
}, 1000);
}