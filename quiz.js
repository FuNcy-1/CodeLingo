// Получаем тему и сложность из адреса страницы.
const params = new URLSearchParams(window.location.search);
const topic = params.get("topic");
const difficulty = params.get("difficulty");

// Отбираем вопросы, которые подходят по обоим параметрам.
const testQuestions = [];

for (const item of questions) {
    if (item.topic === topic && item.difficulty === difficulty) {
        testQuestions.push(item);
    }
}

const question = document.getElementById("question");
const questionNumber = document.getElementById("questionNumber");
const buttons = document.querySelectorAll("#answers button");

const score = document.getElementById("score");
const message = document.getElementById("message");
const nextButton = document.getElementById("nextButton");

const rewards = { easy: 10, medium: 20, hard: 30 };
const reward = rewards[difficulty];
const penalty = reward / 2;

let xp = 0;
let correct = 0;
let wrong = 0;
let answered = false;

function showQuestion(index) {
    const item = testQuestions[index];
    answered = false;
    nextButton.disabled = true;
    message.textContent = "";
    score.textContent = "XP: " + xp;
    questionNumber.textContent = "Вопрос " + (index + 1) + " из " + testQuestions.length;
    question.textContent = item.question;

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].textContent = item.answers[i];
        buttons[i].disabled = false;
        buttons[i].classList.remove("correct", "wrong");
        buttons[i].onclick = function () {
            checkAnswer(item, i);
        };
    }
}

function checkAnswer(item, answer) {
    if (answered) {
        return;
    }
    answered = true;

    for (const button of buttons) {
        button.disabled = true;
    }
    buttons[item.correct].classList.add("correct");

    if (answer === item.correct) {
        correct++;
        xp += reward;
        message.textContent = "Правильно! +" + reward + " XP.";
    } else {
        wrong++;
        // Списываем только те очки, которые уже есть.
        const lost = Math.min(xp, penalty);
        xp -= lost;
        buttons[answer].classList.add("wrong");
        message.textContent = "Неправильно. Правильный ответ: " + item.answers[item.correct] + ".";
        if (lost > 0) {
            message.textContent += " −" + lost + " XP.";
        }

        try {
            saveMistake(item.id);
        } catch (error) {
            message.textContent += " Не удалось сохранить ошибку в браузере.";
            console.error(error);
        }
    }

    if (item.explanation) {
        message.textContent += " " + item.explanation;
    }
    score.textContent = "XP: " + xp;
    nextButton.disabled = false;
}

if (testQuestions.length > 0) {
    showQuestion(0);
} else {
    question.textContent = "Вопросы не найдены";
    document.getElementById("answers").hidden = true;
    nextButton.hidden = true;
    score.hidden = true;
}
