
let count = 0;

let display = document.getElementById("count");

function increment() {
    count++;
    display.innerHTML = count;
    changeColor();
}

function decrement() {
    count--;
    display.innerHTML = count;
    changeColor();
}

function reset() {
    count = 0;
    display.innerHTML = count;
    changeColor();
}

function changeColor() {
    if (count > 0) {
        display.style.color = "green";
    }
    else if (count < 0) {
        display.style.color = "red";
    }
    else {
        display.style.color = "black";
    }
}
