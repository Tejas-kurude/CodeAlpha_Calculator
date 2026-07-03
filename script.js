const screen = document.getElementById("screen");
const historyDisplay = document.getElementById("history");

function append(value) {
    screen.value += value;
}

function clearScreen() {
    screen.value = "";
    historyDisplay.textContent = "";
}

function deleteLast() {
    screen.value = screen.value.slice(0, -1);
}

function calculate() {
    try {
        const expression = screen.value;
        const result = eval(expression);

        historyDisplay.textContent = expression + " =";
        screen.value = result;
    } catch {
        screen.value = "Error";

        setTimeout(() => {
            screen.value = "";
        }, 1000);
    }
}

document.addEventListener("keydown", (e) => {

    if ("0123456789+-*/.%".includes(e.key)) {
        append(e.key);
    }

    if (e.key === "Enter") {
        calculate();
    }

    if (e.key === "Backspace") {
        deleteLast();
    }

    if (e.key === "Escape") {
        clearScreen();
    }
});