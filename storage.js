function getNum(key) {
    return Number(localStorage.getItem(key)) || 0;
}

function addNum(key, delta) {
    localStorage.setItem(key, String(getNum(key) + delta));
}

// Сохранение результата теста
function saveResult(topic, difficulty, correct, wrong, xp) {
    addNum("xp", xp);
    addNum("tests", 1);
    addNum("correct", correct);
    addNum("wrong", wrong);
    const bestKey = "best_" + topic;
    if (xp > getNum(bestKey)) {
        localStorage.setItem(bestKey, String(xp));
    }

    saveAttempt(topic, difficulty, correct, wrong, xp);
    saveLastAttempt(topic, difficulty);
}

// Сохранение ошибочного вопроса по id
function saveMistake(id) {
    const list = getMistakes();
    if (!list.includes(id)) {
        list.push(id);
        localStorage.setItem("mistakes", JSON.stringify(list));
    }
}

function removeMistake(id) {
    const list = getMistakes().filter(item => item !== id);
    localStorage.setItem("mistakes", JSON.stringify(list));
}

function readList(key) {
    try {
        const list = JSON.parse(localStorage.getItem(key));
        return Array.isArray(list) ? list : [];
    } catch {
        return [];
    }
}

function getMistakes() {
    return readList("mistakes");
}

function getAttempts() {
    return readList("attempts");
}

function getStats() {
    const xp = getNum("xp");
    const correct = getNum("correct");
    const wrong = getNum("wrong");
    const total = correct + wrong;
    return {
        xp,
        level: Math.floor(xp / 100) + 1,
        tests: getNum("tests"),
        correct,
        wrong,
        accuracy: total > 0 ? Math.round(correct / total * 100) : 0
    };
}

function getBest(topic) {
    return getNum("best_" + topic);
}

function clearProgress() {
    const keys = [
        "xp",
        "tests",
        "correct",
        "wrong",
        "lastDifficulty",
        "mistakes",
        "attempts",
        "weeklyGoal",
        "lastTopic"
    ];

    keys.forEach(key => localStorage.removeItem(key));

    Object.keys(localStorage)
        .filter(key => key.startsWith("best_"))
        .forEach(key => localStorage.removeItem(key));
}

function saveName(name) {
    localStorage.setItem("username", name);
}

function getName() {
    return localStorage.getItem("username") || "";
}

const ACHIEVEMENTS = [
    { id: "first_step",   title: "Первый шаг",   description: "Пройти первый тест" },
    { id: "sniper",       title: "Снайпер",      description: "Точность 100% (минимум 5 ответов)" },
    { id: "student",      title: "Ученик",       description: "Пройти 5 тестов" },
    { id: "programmer",   title: "Программист",  description: "Набрать 100 XP" },
    { id: "expert",       title: "Эксперт",      description: "Набрать 500 XP" }
];

function checkAchievements() {
    const stats = getStats();
    const earned = new Set(readList("achievements"));

    if (stats.tests >= 1) earned.add("first_step");
    if (stats.correct >= 5 && stats.accuracy === 100) earned.add("sniper");
    if (stats.tests >= 5) earned.add("student");
    if (stats.xp >= 100) earned.add("programmer");
    if (stats.xp >= 500) earned.add("expert");

    const ids = [...earned];
    localStorage.setItem("achievements", JSON.stringify(ids));
    return ids;
}

// Храним только 10 последних попыток.
function saveAttempt(topic, difficulty, correct, wrong, xp) {
    const attempts = getAttempts();
    attempts.unshift({ date: new Date().toISOString(), topic, difficulty, correct, wrong, xp });
    localStorage.setItem("attempts", JSON.stringify(attempts.slice(0, 10)));
}

// Недельная цель
function saveWeeklyGoal(goal) {
    localStorage.setItem("weeklyGoal", String(goal));
}

function getWeeklyGoal() {
    return getNum("weeklyGoal") || 5;
}

function getWeeklyProgress() {
    const monday = new Date();
    const day = monday.getDay() || 7;
    monday.setDate(monday.getDate() - day + 1);
    monday.setHours(0, 0, 0, 0);
    const start = monday.toISOString();
    return getAttempts().filter(attempt => attempt.date >= start).length;
}

// Быстрый повтор
function saveLastAttempt(topic, difficulty) {
    localStorage.setItem("lastTopic", topic);
    localStorage.setItem("lastDifficulty", difficulty);
}

function getLastAttempt() {
    const topic = localStorage.getItem("lastTopic");
    const difficulty = localStorage.getItem("lastDifficulty");
    if (topic && difficulty) {
        return { topic, difficulty };
    }
    return null;
}
