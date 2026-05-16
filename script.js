const input = document.getElementById("input");
const timer = document.getElementById("time");
const wpmText = document.getElementById("wpm");

let timeLeft = 60;
let started = false;

input.addEventListener("input", () => {

    if(!started){
        startTimer();
        started = true;
    }

    let words = input.value.trim().split(" ").length;

    let wpm = Math.round(words / ((60 - timeLeft) / 60));

    if(isFinite(wpm)){
        wpmText.innerText = wpm;
    }
});

function startTimer(){

    let interval = setInterval(() => {

        timeLeft--;
        timer.innerText = timeLeft;

        if(timeLeft <= 0){
            clearInterval(interval);
            input.disabled = true;
        }

    }, 1000);
}