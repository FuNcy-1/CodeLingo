function showRecords() {
    var s = getStats();
    var html = "";
    html += "<p>XP: " + s.xp + " | Уровень: " + s.level + " | Тестов: " + s.tests + "</p>";
    html += "<p>Правильных: " + s.correct + " | Ошибок: " + s.wrong + " | Точность: " + s.accuracy + "%</p>";

    ["html", "css", "js", "cpp"].forEach(function (topic) {
        html += "<p>" + topic.toUpperCase() + ": рекорд " + getBest(topic) + " XP</p>";
    });

    html += "<p>Вопросов на повторении: " + getMistakes().length + "</p>";
    document.getElementById("records-list").innerHTML = html;
}

document.getElementById("clear-btn").addEventListener("click", function () {
    clearProgress();
    showRecords();
});

// Показ при загрузке страницы
showRecords();