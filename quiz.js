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

const answers = document.getElementById("answers");
const orderTask = document.getElementById("orderTask");
const lineOptions = document.getElementById("lineOptions");
const yourCode = document.getElementById("yourCode");
const undoLine = document.getElementById("undoLine");
const resetLines = document.getElementById("resetLines");
const checkLines = document.getElementById("checkLines");
const orderSolution = document.getElementById("orderSolution");
const correctCode = document.getElementById("correctCode");

function showOrderTask(item) {
    // Перемешиваем копию, сохраняя исходный ответ в банке.
    const lines = item.lines.slice();
    for (let i = lines.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lines[i], lines[j]] = [lines[j], lines[i]];
    }
    if (lines.every((line, i) => line === item.lines[i])) {
        lines.push(lines.shift());
    }

    const selected = [];
    lineOptions.replaceChildren();
    orderSolution.hidden = true;
    correctCode.textContent = "";

    function updateCode() {
        yourCode.textContent = selected.map(button => button.textContent).join("\n");
        undoLine.disabled = answered || selected.length === 0;
        resetLines.disabled = undoLine.disabled;
        checkLines.disabled = answered || selected.length !== lines.length;
    }

    for (const line of lines) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "code-line";
        const code = document.createElement("code");
        code.textContent = line;
        button.append(code);
        button.onclick = function () {
            if (answered || button.disabled) return;
            button.disabled = true;
            selected.push(button);
            updateCode();
        };
        const row = document.createElement("div");
        row.append(button);
        lineOptions.append(row);
    }

    undoLine.onclick = function () {
        if (answered || selected.length === 0) return;
        selected.pop().disabled = false;
        updateCode();
    };

    resetLines.onclick = function () {
        if (answered) return;
        for (const button of selected) button.disabled = false;
        selected.length = 0;
        updateCode();
    };

    checkLines.onclick = function () {
        if (answered || selected.length !== lines.length) return;
        const isCorrect = selected.every((button, i) => button.textContent === item.lines[i]);
        correctCode.textContent = item.lines.join("\n");
        orderSolution.hidden = false;
        checkAnswer(item, isCorrect);
        updateCode();
        nextButton.focus();
    };
    updateCode();
}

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

    const isOrder = item.type === "order";
    answers.hidden = isOrder;
    orderTask.hidden = !isOrder;
    if (isOrder) {
        showOrderTask(item);
        return;
    }

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].textContent = item.answers[i];
        buttons[i].disabled = false;
        buttons[i].classList.remove("correct", "wrong");
        buttons[i].onclick = function () {
            if (answered) return;
            for (const button of buttons) button.disabled = true;
            buttons[item.correct].classList.add("correct");
            if (i !== item.correct) buttons[i].classList.add("wrong");
            checkAnswer(item, i === item.correct);
        };
    }
}

function checkAnswer(item, isCorrect) {
    if (answered) {
        return;
    }
    answered = true;

    if (isCorrect) {
        correct++;
        xp += reward;
        message.textContent = "Правильно! +" + reward + " XP.";
        // Функцию достижения подключает участник №1 в storage.js (#32).
        if (item.type === "order" && typeof saveCodeBuilder === "function") {
            try {
                saveCodeBuilder();
            } catch (error) {
                message.textContent += " Не удалось сохранить достижение.";
                console.error(error);
            }
        }
    } else {
        wrong++;
        // Списываем только те очки, которые уже есть.
        const lost = Math.min(xp, penalty);
        xp -= lost;
        message.textContent = item.type === "order"
            ? "Неправильный порядок строк."
            : "Неправильно. Правильный ответ: " + item.answers[item.correct] + ".";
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
        if (orderTask.hidden) buttons[0].focus();
        else lineOptions.querySelector("button").focus();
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
