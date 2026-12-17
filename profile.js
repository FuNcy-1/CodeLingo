const nameInput = document.getElementById("name-input");
nameInput.value = getName();

document.getElementById("save-name-btn").addEventListener("click", function () {
    const name = nameInput.value.trim();
    if (name) {
        saveName(name);
        renderStats();
    }
});

function addRow(block, text, className = "") {
    const row = document.createElement("p");
    row.textContent = text;
    if (className) row.className = className;
    block.append(row);
    return row;
}

function renderStats() {
    const stats = getStats();
    const block = document.getElementById("stats-block");
    block.replaceChildren();
    addRow(block, "Имя: " + (getName() || "—"));
    addRow(block, "Уровень: " + stats.level);
    addRow(block, "XP: " + stats.xp);
    addRow(block, "Тестов пройдено: " + stats.tests);
    addRow(block, "Правильных ответов: " + stats.correct);
    addRow(block, "Ошибок: " + stats.wrong);
    addRow(block, "Точность: " + stats.accuracy + "%");
}

function renderTopics() {
    const block = document.getElementById("topics-block");
    block.replaceChildren();
    for (const topic of ["html", "css", "js", "cpp"]) {
        addRow(block, topic.toUpperCase() + ": рекорд " + getBest(topic) + " XP");
    }
    addRow(block, "Вопросов на повторении: " + getMistakes().length);
}

function renderAchievements() {
    const earned = checkAchievements();
    const block = document.getElementById("achievements-block");
    block.replaceChildren();
    for (const item of ACHIEVEMENTS) {
        const row = addRow(block, earned.includes(item.id) ? "✅ " : "⬜ ");
        const title = document.createElement("b");
        title.textContent = item.title;
        row.append(title, " — " + item.description);
    }
}

function renderHistory() {
    const attempts = getAttempts();
    const block = document.getElementById("history-block");
    block.replaceChildren();

    if (attempts.length === 0) {
        addRow(block, "Вы ещё не проходили викторины", "history-empty");
        return;
    }

    for (const attempt of attempts) {
        const row = addRow(block, "", "history-item");
        const date = document.createElement("b");
        date.textContent = new Date(attempt.date).toLocaleString("ru-RU");
        row.append(date, " — " + attempt.topic.toUpperCase() + " (" + attempt.difficulty + "): "
            + attempt.correct + " правильных, " + attempt.wrong + " ошибок, +" + attempt.xp + " XP");
    }
}

const goalSelect = document.getElementById("goal-select");

function renderGoal() {
    const goal = getWeeklyGoal();
    const progress = getWeeklyProgress();
    goalSelect.value = goal;
    document.getElementById("goal-value").textContent = progress + " из " + goal;
    document.getElementById("goal-done").hidden = progress < goal;
}

function updateGoal() {
    saveWeeklyGoal(Number(goalSelect.value));
    renderGoal();
}

goalSelect.addEventListener("change", updateGoal);
document.getElementById("save-goal-btn").addEventListener("click", updateGoal);

function renderProfile() {
    renderStats();
    renderTopics();
    renderAchievements();
    renderGoal();
    renderHistory();
}

document.getElementById("clear-btn").addEventListener("click", function () {
    clearProgress();
    renderProfile();
});

renderProfile();
