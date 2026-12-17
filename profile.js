// Загрузка имени при старте
document.getElementById("name-input").value = getName();

document.getElementById("save-name-btn").addEventListener("click", function () {
    var name = document.getElementById("name-input").value.trim();
    if (name) {
        saveName(name);
        renderStats();
    }
});

function renderStats() {
    var s = getStats();
    var html = "";
    html += "<p>Имя: " + (getName() || "—") + "</p>";
    html += "<p>Уровень: " + s.level + "</p>";
    html += "<p>XP: " + s.xp + "</p>";
    html += "<p>Тестов пройдено: " + s.tests + "</p>";
    html += "<p>Правильных ответов: " + s.correct + "</p>";
    html += "<p>Ошибок: " + s.wrong + "</p>";
    html += "<p>Точность: " + s.accuracy + "%</p>";
    document.getElementById("stats-block").innerHTML = html;
}

function renderTopics() {
    var html = "";
    ["html", "css", "js", "cpp"].forEach(function (t) {
        html += "<p>" + t.toUpperCase() + ": рекорд " + getBest(t) + " XP</p>";
    });
    html += "<p>Вопросов на повторении: " + getMistakes().length + "</p>";
    document.getElementById("topics-block").innerHTML = html;
}

function renderAchievements() {
    var earned = checkAchievements();
    var all = getAllAchievements();
    var html = "";
    all.forEach(function (a) {
        var has = earned.indexOf(a.id) !== -1;
        html += "<p>" + (has ? "✅" : "⬜") + " <b>" + a.title + "</b> — " + a.description + "</p>";
    });
    document.getElementById("achievements-block").innerHTML = html;
}

document.getElementById("clear-btn").addEventListener("click", function () {
    clearProgress();
    renderStats();
    renderTopics();
    renderAchievements();
});

renderStats();
renderTopics();
renderAchievements();