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
    renderGoal();
    renderHistory();
});

function renderHistory() {
    var attempts = getAttempts();
    var html = "";

    if (attempts.length === 0) {
        html = "<p class=\"history-empty\">Вы ещё не проходили викторины</p>";
    } else {
        attempts.forEach(function (a) {
            var date = new Date(a.date).toLocaleString("ru-RU");
            html += "<p class=\"history-item\"><b>" + date + "</b> — "
                + a.topic.toUpperCase() + " (" + a.difficulty + "): "
                + a.correct + " правильных, " + a.wrong + " ошибок, +"
                + a.xp + " XP</p>";
        });
    }

    document.getElementById("history-block").innerHTML = html;
}

function renderGoal() {
    var goal = getWeeklyGoal();
    var progress = getWeeklyProgress();
    var html = "";

    html += "<p class=\"goal-text\">Цель на неделю: ";
    html += "<select id='goal-select'>";
    html += "<option value='3'" + (goal === 3 ? " selected" : "") + ">3 викторины</option>";
    html += "<option value='5'" + (goal === 5 ? " selected" : "") + ">5 викторин</option>";
    html += "<option value='10'" + (goal === 10 ? " selected" : "") + ">10 викторин</option>";
    html += "</select></p>";

    html += "<p class=\"goal-progress\">Прогресс: <b>" + progress + " из " + goal + "</b> викторин</p>";

    if (progress >= goal) {
        html += "<p class=\"goal-done\">✅ Цель выполнена!</p>";
    }

    html += "<button id='save-goal-btn' class=\"goal-save-btn\">Сохранить цель</button>";

    document.getElementById("goal-block").innerHTML = html;

    document.getElementById("goal-select").addEventListener("change", function () {
        saveWeeklyGoal(Number(this.value));
        renderGoal();
    });

    document.getElementById("save-goal-btn").addEventListener("click", function () {
        saveWeeklyGoal(Number(document.getElementById("goal-select").value));
        renderGoal();
    });
}

renderStats();
renderTopics();
renderAchievements();
renderGoal();
renderHistory();