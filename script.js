// ----------------- Quotes -----------------
const quotes = [
    "Small steps every day lead to big change.",
    "You are becoming better than yesterday.",
    "Consistency beats motivation.",
    "Your future self will thank you."
];

const quoteElement = document.getElementById("quote");
if(quoteElement) {
    quoteElement.innerText = quotes[Math.floor(Math.random() * quotes.length)];
}

// ----------------- Daily Journal -----------------
const dateInput = document.getElementById("date");
if(dateInput) dateInput.valueAsDate = new Date();

function saveEntry() {
    const date = dateInput.value;
    const text = document.getElementById("journal").value;

    if(!text) { alert("Please write something."); return; }

    localStorage.setItem(date, text);
    showEntry();
}

function showEntry() {
    const date = dateInput.value;
    const saved = localStorage.getItem(date);
    const display = document.getElementById("savedEntry");
    if(display) display.innerText = saved ? saved : "No entry for this date.";
}

if(dateInput) dateInput.addEventListener("change", showEntry);
showEntry();

// ----------------- Goals -----------------
function addGoal() {
    const input = document.getElementById("goalInput");
    if(!input) return;
    const goalText = input.value;
    if(!goalText) return;

    const goals = JSON.parse(localStorage.getItem("goals")) || [];
    goals.push(goalText);
    localStorage.setItem("goals", JSON.stringify(goals));

    input.value = "";
    showGoals();
}

function showGoals() {
    const listElement = document.getElementById("goalList");
    if(!listElement) return;
    const goals = JSON.parse(localStorage.getItem("goals")) || [];
    listElement.innerHTML = "";

    goals.forEach(goal => {
        const li = document.createElement("li");
        li.textContent = goal;
        listElement.appendChild(li);
    });
}

showGoals();
