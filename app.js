const startButton = document.getElementById("start-btn");
const repeatButton = document.getElementById("repeat-btn");
const selection = {};

function setupChoice(selector, key) {
    const buttons = document.querySelectorAll(selector);

    for (const button of buttons) {
        button.addEventListener("click", function () {
            for (const item of buttons) {
                item.classList.toggle("selected", item === button);
            }
            selection[key] = button.dataset[key];
            startButton.disabled = !(selection.topic && selection.difficulty);
        });
    } 
}

setupChoice(".topic-btn", "topic");
setupChoice(".diff-btn", "difficulty");

function startQuiz({ topic, difficulty }) {
    window.location.href = "quiz.html?" + new URLSearchParams({ topic, difficulty });
}

startButton.addEventListener("click", function () {
    startQuiz(selection);
});

document.getElementById("profile-btn").addEventListener("click", function () {
    window.location.href = "profile.html";
});

const lastAttempt = getLastAttempt();
if (lastAttempt) {
    repeatButton.textContent = "Снова пройти " + lastAttempt.topic.toUpperCase() + " · " + lastAttempt.difficulty;
    repeatButton.hidden = false;
    repeatButton.addEventListener("click", function () {
        startQuiz(lastAttempt);
    });
}
