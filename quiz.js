// Предпросмотр страницы для Issue #3. Показываем первый вопрос из банка.
const firstQuestion = questions[0];
const buttons = document.querySelectorAll("#answers button");

document.getElementById("questionNumber").textContent = "Вопрос 1";
document.getElementById("question").textContent = firstQuestion.question;

for (let i = 0; i < buttons.length; i++) {
    buttons[i].textContent = firstQuestion.answers[i];
}
