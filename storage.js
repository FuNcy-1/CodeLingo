function getNum(key) {
    return Number(localStorage.getItem(key)) || 0;
}

function addNum(key, delta) {
    localStorage.setItem(key, String(getNum(key) + delta));
}

// Сохранение результата теста
// Вызывается в конце викторины: saveResult("html", "easy", 4, 1, 35)
function saveResult(topic, difficulty, correct, wrong, xp) {
    addNum("xp", xp);
    addNum("tests", 1);
    addNum("correct", correct);
    addNum("wrong", wrong);
    localStorage.setItem("lastDifficulty", difficulty);
    var bestKey = "best_" + topic;
    if (xp > getNum(bestKey)) {
        localStorage.setItem(bestKey, String(xp));
    }

    saveAttempt(topic, difficulty, correct, wrong, xp);
    saveLastAttempt(topic, difficulty);
}

// Сохранение ошибочного вопроса по id
function saveMistake(id) {
    var list = getMistakes();
    if (list.indexOf(id) === -1) {
        list.push(id);
        localStorage.setItem("mistakes", JSON.stringify(list));
    }
}

function removeMistake(id) {
    var list = getMistakes().filter(function (x) { return x !== id; });
    localStorage.setItem("mistakes", JSON.stringify(list));
}

function getMistakes() {
    try {
        return JSON.parse(localStorage.getItem("mistakes")) || [];
    } catch {
        return [];
    }
}

function getStats() {
    var xp = getNum("xp");
    var c = getNum("correct");
    var w = getNum("wrong");
    var total = c + w;
    return {
        xp: xp,
        level: Math.floor(xp / 100) + 1,
        tests: getNum("tests"),
        correct: c,
        wrong: w,
        accuracy: total > 0 ? Math.round(c / total * 100) : 0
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
    var s = getStats();
    var earned = JSON.parse(localStorage.getItem("achievements")) || [];

    if (s.tests >= 1 && earned.indexOf("first_step") === -1) earned.push("first_step");
    if (s.correct >= 5 && s.accuracy === 100 && earned.indexOf("sniper") === -1) earned.push("sniper");
    if (s.tests >= 5 && earned.indexOf("student") === -1) earned.push("student");
    if (s.xp >= 100 && earned.indexOf("programmer") === -1) earned.push("programmer");
    if (s.xp >= 500 && earned.indexOf("expert") === -1) earned.push("expert");

    localStorage.setItem("achievements", JSON.stringify(earned));
    return earned;
}

function getAchievements() {
    return JSON.parse(localStorage.getItem("achievements")) || [];
}

function getAllAchievements() {
    return ACHIEVEMENTS;
}

function saveAttempt(topic, difficulty, correct, wrong, xp) {
    var attempts = getAttempts();
    attempts.unshift({
        date: new Date().toISOString(),
        topic: topic,
        difficulty: difficulty,
        correct: correct,
        wrong: wrong,
        xp: xp
    });
    // Храним только 10 последних
    if (attempts.length > 10) {
        attempts = attempts.slice(0, 10);
    }
    localStorage.setItem("attempts", JSON.stringify(attempts));
}

function getAttempts() {
    try {
        return JSON.parse(localStorage.getItem("attempts")) || [];
    } catch {
        return [];
    }
}

// недельная цель

function saveWeeklyGoal(goal) {
    localStorage.setItem("weeklyGoal", String(goal));
}

function getWeeklyGoal() {
    return Number(localStorage.getItem("weeklyGoal")) || 5;
}

function getMondayOfCurrentWeek() {
    var now = new Date();
    var day = now.getDay(); // 0 = воскресенье
    var diff = now.getDate() - day + (day === 0 ? -6 : 1);
    var monday = new Date(now.setDate(diff));
    monday.setHours(0, 0, 0, 0);
    return monday.toISOString();
}

function getWeeklyAttempts() {
    var attempts = getAttempts();
    var monday = getMondayOfCurrentWeek();
    return attempts.filter(function (a) {
        return a.date >= monday;
    });
}

function getWeeklyProgress() {
    return getWeeklyAttempts().length;
}

// быстрый повтор

function saveLastAttempt(topic, difficulty) {
    localStorage.setItem("lastTopic", topic);
    localStorage.setItem("lastDifficulty", difficulty);
}

function getLastAttempt() {
    var topic = localStorage.getItem("lastTopic");
    var difficulty = localStorage.getItem("lastDifficulty");
    if (topic && difficulty) {
        return { topic: topic, difficulty: difficulty };
    }
    return null;
}