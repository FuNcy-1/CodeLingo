// Выбор темы
let selectedTopic = null;
let selectedDifficulty = null;
const startButton = document.getElementById("start-btn");

startButton.disabled = true;

function updateStartButton() {
    startButton.disabled =
        !selectedTopic || !selectedDifficulty;
}

document.querySelectorAll(".topic-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        document.querySelectorAll(".topic-btn").forEach(function (b) {
            b.classList.remove("selected");
        });
        btn.classList.add("selected");
        selectedTopic = btn.dataset.topic;
        updateStartButton();
    });
});

// Выбор сложности
document.querySelectorAll(".diff-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        document.querySelectorAll(".diff-btn").forEach(function (b) {
            b.classList.remove("selected");
        });
        btn.classList.add("selected");
        selectedDifficulty = btn.dataset.difficulty;
        updateStartButton();
    });
});

// Старт теста
document.getElementById("start-btn").addEventListener("click", function () {
    if (!selectedTopic || !selectedDifficulty) {
        alert("Сначала выбери тему и сложность!");
        return;
    }
    window.location.href = "quiz.html?topic=" + selectedTopic + "&difficulty=" + selectedDifficulty;
});

// Переход на страницу рекордов
document.getElementById("records-btn").addEventListener("click", function () {
    window.location.href = "records.html";
});