// Получаем тему и сложность из адреса страницы.
const params = new URLSearchParams(window.location.search);
const topic = params.get("topic");
const difficulty = params.get("difficulty");

const isReview = params.get("mode") === "mistakes";
const topicNames = { html: "HTML", css: "CSS", js: "JavaScript", cpp: "C++" };
const reviewTopic = document.getElementById("reviewTopic");
const reviewStatus = document.getElementById("reviewStatus");
let testQuestions = [];
let fixedCount = 0;

// Список на время тренировки фиксирован, чтобы удаление ошибки не пропускало следующий вопрос.
function savedQuestions() {
    const ids = getMistakes();
    if (!Array.isArray(ids)) throw new Error("Повреждён список ошибок");
    return questions.filter(item => ids.includes(item.id));
}

function matchesTopic(item) {
    return !topic || item.topic === topic;
}

const question = document.getElementById("question");
const hintBlock = document.getElementById("hintBlock");
const hintText = document.getElementById("hintText");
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
const reward = isReview ? 0 : rewards[difficulty];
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

const inputTask = document.getElementById("inputTask");
const answerInput = document.getElementById("answerInput");
const checkInput = document.getElementById("checkInput");

answerInput.oninput = function () {
    checkInput.disabled = answered || answerInput.value.trim() === "";
};

inputTask.onsubmit = function (event) {
    event.preventDefault();
    const item = testQuestions[currentIndex];
    const answer = answerInput.value.trim();
    if (answered || answer === "" || item.type !== "input") return;

    answerInput.disabled = true;
    checkInput.disabled = true;
    checkAnswer(item, answer === item.answer);
    nextButton.focus();
};

const multipleTask = document.getElementById("multipleTask");
const multipleOptions = document.getElementById("multipleOptions");
const checkMultiple = document.getElementById("checkMultiple");

function showMultipleTask(item) {
    multipleOptions.replaceChildren();
    checkMultiple.disabled = true;
    const boxes = [];

    for (const answer of item.answers) {
        const row = document.createElement("div");
        const label = document.createElement("label");
        const box = document.createElement("input");
        box.type = "checkbox";
        boxes.push(box);
        label.append(box, " " + answer);
        row.append(label);
        multipleOptions.append(row);
    }

    multipleOptions.onchange = function () {
        checkMultiple.disabled = answered || !boxes.some(box => box.checked);
    };

    checkMultiple.onclick = function () {
        if (answered || checkMultiple.disabled) return;

        let isCorrect = true;
        for (let i = 0; i < boxes.length; i++) {
            const shouldBeChecked = item.correct.includes(i);
            if (boxes[i].checked !== shouldBeChecked) isCorrect = false;
            boxes[i].disabled = true;
        }

        checkMultiple.disabled = true;
        checkAnswer(item, isCorrect);
        nextButton.focus();
    };
    boxes[0].focus();
}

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

function showHint(hint) {
    hintBlock.open = false;
    hintBlock.hidden = !hint;
    hintText.textContent = hint || "";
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
    if (isReview) questionNumber.textContent += " · " + topicNames[item.topic];
    question.textContent = item.question;
    showHint(item.hint);

    // Выводим даже HTML-теги как текст. Для обычного вопроса скрываем блок.
    questionCode.textContent = item.code || "";
    codeBlock.hidden = !item.code;

    const isOrder = item.type === "order";
    const isInput = item.type === "input";
    const isMultiple = item.type === "multiple";
    answers.hidden = isOrder || isInput || isMultiple;
    multipleTask.hidden = !isMultiple;
    orderTask.hidden = !isOrder;
    inputTask.hidden = !isInput;
    if (isMultiple) {
        showMultipleTask(item);
        return;
    }
    if (isInput) {
        answerInput.value = "";
        answerInput.disabled = false;
        checkInput.disabled = true;
        answerInput.focus();
        return;
    }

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

function fixMistake(id) {
    try {
        removeMistake(id);
        fixedCount++;
        message.textContent = "Правильно! Ошибка исправлена.";
    } catch (error) {
        message.textContent = "Ответ верный, но удалить ошибку не удалось. Попробуй ещё раз позже.";
        return;
    }

    // Поддержка достижения за пять разных исправленных вопросов (#32).
    if (typeof saveFixedMistake === "function") {
        try {
            saveFixedMistake(id);
        } catch (error) {
            message.textContent += " Не удалось сохранить достижение.";
        }
    }
}

function checkAnswer(item, isCorrect) {
    if (answered) {
        return;
    }
    answered = true;
    showHint("");

    if (isCorrect) {
        correct++;
        if (isReview) {
            fixMistake(item.id);
        } else {
            xp += reward;
            message.textContent = "Правильно! +" + reward + " XP.";
        }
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
        if (item.type === "order") {
            message.textContent = "Неправильный порядок строк.";
        } else if (item.type === "multiple") {
            message.textContent = "Неправильно.";
        } else {
            const solution = item.type === "input" ? item.answer : item.answers[item.correct];
            message.textContent = "Неправильно. Правильный ответ: " + solution + ".";
        }
        if (lost > 0) {
            message.textContent += " −" + lost + " XP.";
        }

        if (isReview) {
            message.textContent += " Вопрос остался на повторение.";
        } else {
            try {
                saveMistake(item.id);
            } catch (error) {
                message.textContent += " Не удалось сохранить ошибку в браузере.";
                console.error(error);
            }
        }
    }

    if (item.type === "multiple") {
        const solutions = item.correct.map(index => item.answers[index]);
        message.textContent += " Правильные варианты: " + solutions.join(", ") + ".";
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
        if (!answers.hidden) buttons[0].focus();
        if (!orderTask.hidden) lineOptions.querySelector("button").focus();
    } else {
        showResult();
    }
}

function showResult() {
    quiz.hidden = true;
    result.hidden = false;
    if (isReview) {
        document.getElementById("resultTitle").textContent = "Тренировка завершена!";
        document.getElementById("finalScore").textContent = "Исправлено за тренировку: " + fixedCount;
        const remaining = document.getElementById("correctCount");
        const total = document.getElementById("wrongCount");
        try {
            const all = savedQuestions();
            const count = all.filter(matchesTopic).length;
            remaining.textContent = topic ? "Осталось по выбранной теме: " + count : "";
            total.textContent = "Осталось по всем темам: " + all.length;
            restartButton.hidden = count === 0;
        } catch (error) {
            remaining.textContent = "Не удалось загрузить список ошибок.";
            total.textContent = "";
        }
        if (restartButton.hidden) reviewTopic.focus();
        else restartButton.focus();
        return;
    }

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
    if (isReview) {
        fixedCount = 0;
        result.hidden = true;
        quiz.hidden = true;
        reviewStatus.textContent = "";
        try {
            const all = savedQuestions();
            testQuestions = all.filter(matchesTopic);
            if (testQuestions.length === 0) {
                reviewStatus.textContent = all.length === 0
                    ? "Ошибок для повторения нет. Можно пройти новый тест!"
                    : "По этой теме ошибок нет. Выбери другую тему или все темы.";
                return;
            }
        } catch (error) {
            reviewStatus.textContent = "Не удалось загрузить ошибки. Проверь доступ к хранилищу браузера.";
            return;
        }
    }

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

nextButton.onclick = nextQuestion;
restartButton.onclick = startQuiz;

if (isReview) {
    document.title = "Работа над ошибками — CodeLingo";
    document.getElementById("reviewPanel").hidden = false;
    document.getElementById("reviewLink").hidden = true;
    reviewTopic.value = topic || "";
    score.hidden = true;
    restartButton.textContent = "Повторить оставшиеся";
    startQuiz();
} else {
    testQuestions = questions.filter(item => item.topic === topic && item.difficulty === difficulty);
    if (testQuestions.length > 0) {
        startQuiz();
    } else {
        question.textContent = "Вопросы не найдены";
        answers.hidden = true;
        nextButton.hidden = true;
        score.hidden = true;
        progress.hidden = true;
    }
}
