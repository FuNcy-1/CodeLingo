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

function showQuestion(index) {
    const item = testQuestions[index];

    questionNumber.textContent = "Вопрос " + (index + 1) + " из " + testQuestions.length;
    question.textContent = item.question;

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].textContent = item.answers[i];
    }
}

if (testQuestions.length > 0) {
    showQuestion(0);
} else {
    question.textContent = "Вопросы не найдены";
    document.getElementById("answers").hidden = true;
    document.getElementById("nextButton").hidden = true;
    document.getElementById("score").hidden = true;
}
