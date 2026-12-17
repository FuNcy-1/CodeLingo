
// Выбор темы и сложности
let selectedTopic = null;
let selectedDifficulty = null;

const topicButtons = document.querySelectorAll(".topic-btn");
const difficultyButtons = document.querySelectorAll(".diff-btn");
const startButton = document.getElementById("start-btn");

// Проверяем, выбраны ли оба параметра
function updateStartButton() {
    startButton.disabled = !(selectedTopic && selectedDifficulty);
}

// Выбор темы
topicButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        topicButtons.forEach(function (item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedTopic = button.dataset.topic;

        updateStartButton();
    });
});

// Выбор сложности
difficultyButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        difficultyButtons.forEach(function (item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedDifficulty = button.dataset.difficulty;

        updateStartButton();
    });
});

// Запуск викторины
startButton.addEventListener("click", function () {
    if (!selectedTopic || !selectedDifficulty) {
        return;
    }

    const params = new URLSearchParams({
        topic: selectedTopic,
        difficulty: selectedDifficulty
    });

    window.location.href = "quiz.html?" + params.toString();
});

// Начальное состояние кнопки
updateStartButton();

document.getElementById("profile-btn").addEventListener("click", function () {
    window.location.href = "profile.html";
});

// быстрый повтор

var repeatButton = document.getElementById("repeat-btn");
var lastAttempt = getLastAttempt();

if (lastAttempt) {
    repeatButton.textContent = "Снова пройти " + lastAttempt.topic.toUpperCase() + " · " + lastAttempt.difficulty;
    repeatButton.style.display = "inline-block";

    repeatButton.addEventListener("click", function () {
        var params = new URLSearchParams({
            topic: lastAttempt.topic,
            difficulty: lastAttempt.difficulty
        });
        window.location.href = "quiz.html?" + params.toString();
    });
}