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
const codeBlock = document.getElementById("codeBlock");
const questionCode = document.getElementById("questionCode");
const questionNumber = document.getElementById("questionNumber");
const buttons = document.querySelectorAll("#answers button");

const score = document.getElementById("score");
const message = document.getElementById("message");
const nextButton = document.getElementById("nextButton");

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const progress = document.getElementById("quizProgress");
const restartButton = document.getElementById("restartButton");
const saveMessage = document.getElementById("saveMessage");

const rewards = { easy: 10, medium: 20, hard: 30 };
const reward = rewards[difficulty];
const penalty = reward / 2;

let currentIndex = 0;
let xp = 0;
let correct = 0;
let wrong = 0;
let answered = false;

function showQuestion() {
    const index = currentIndex;
    const item = testQuestions[index];
    answered = false;
    nextButton.disabled = true;
    nextButton.textContent = index === testQuestions.length - 1
        ? "Показать результат" : "Следующий вопрос";
    message.textContent = "";
    score.textContent = "XP: " + xp;
    questionNumber.textContent = "Вопрос " + (index + 1) + " из " + testQuestions.length;
    question.textContent = item.question;

    // Выводим даже HTML-теги как текст. Для обычного вопроса скрываем блок.
    questionCode.textContent = item.code || "";
    codeBlock.hidden = !item.code;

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
    progress.value = correct + wrong;
    nextButton.disabled = false;
}

function nextQuestion() {
    if (!answered) {
        return;
    }

    // Повторный клик не должен пропустить вопрос или повторно сохранить результат.
    answered = false;
    nextButton.disabled = true;
    currentIndex++;

    if (currentIndex < testQuestions.length) {
        showQuestion();
        buttons[0].focus();
    } else {
        showResult();
    }
}

function showResult() {
    quiz.hidden = true;
    result.hidden = false;
    document.getElementById("finalScore").textContent = "За тест: " + xp + " XP";
    document.getElementById("correctCount").textContent = "Правильных ответов: " + correct;
    document.getElementById("wrongCount").textContent = "Неправильных ответов: " + wrong;

    try {
        saveResult(topic, difficulty, correct, wrong, xp);
        saveMessage.textContent = "Результат сохранён.";
    } catch (error) {
        saveMessage.textContent = "Не удалось сохранить результат в браузере.";
        console.error(error);
    }
    restartButton.focus();
}

function startQuiz() {
    currentIndex = 0;
    xp = 0;
    correct = 0;
    wrong = 0;
    progress.max = testQuestions.length;
    progress.value = 0;
    result.hidden = true;
    quiz.hidden = false;
    saveMessage.textContent = "";
    showQuestion();
}

if (testQuestions.length > 0) {
    nextButton.onclick = nextQuestion;
    restartButton.onclick = startQuiz;
    startQuiz();
} else {
    question.textContent = "Вопросы не найдены";
    document.getElementById("answers").hidden = true;
    nextButton.hidden = true;
    score.hidden = true;
    progress.hidden = true;
}
