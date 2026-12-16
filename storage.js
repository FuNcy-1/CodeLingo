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
        "mistakes"
    ];

    keys.forEach(key => localStorage.removeItem(key));

    Object.keys(localStorage)
        .filter(key => key.startsWith("best_"))
        .forEach(key => localStorage.removeItem(key));
}