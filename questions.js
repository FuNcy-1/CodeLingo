// correct — индекс правильного ответа от 0 до 3.
const questions = [
    // HTML
    {
        topic: "html",
        difficulty: "easy",
        question: "Какой тег обозначает абзац?",
        answers: ["<p>", "<h1>", "<img>", "<br>"],
        correct: 0
    },
    {
        topic: "html",
        difficulty: "easy",
        question: "Какой тег с атрибутом href создаёт ссылку в тексте?",
        answers: ["<div>", "<a>", "<p>", "<body>"],
        correct: 1
    },
    {
        topic: "html",
        difficulty: "easy",
        question: "Какой тег вставляет изображение на страницу?",
        answers: ["<p>", "<a>", "<img>", "<h1>"],
        correct: 2
    },
    {
        topic: "html",
        difficulty: "medium",
        question: "Какой атрибут задаёт альтернативный текст изображения?",
        answers: ["src", "href", "title", "alt"],
        correct: 3
    },
    {
        topic: "html",
        difficulty: "medium",
        question: "Какой элемент создаёт нумерованный список?",
        answers: ["<ul>", "<ol>", "<li>", "<dl>"],
        correct: 1
    },
    {
        topic: "html",
        difficulty: "medium",
        question: "Какой тип поля ввода скрывает вводимые символы?",
        answers: ["password", "hidden", "text", "email"],
        correct: 0
    },
    {
        topic: "html",
        difficulty: "hard",
        question: "С каким атрибутом поля ввода должно совпадать значение for у связанного с ним label?",
        answers: ["name", "type", "value", "id"],
        correct: 3
    },
    {
        topic: "html",
        difficulty: "hard",
        question: "Какая кнопка внутри формы по умолчанию не отправляет и не сбрасывает её данные?",
        answers: ["<button>", "<button type=\"submit\">", "<button type=\"button\">", "<button type=\"reset\">"],
        correct: 2
    },
    {
        topic: "html",
        difficulty: "hard",
        question: "Какая кодировка формы нужна для отправки файлов методом POST?",
        answers: ["text/plain", "multipart/form-data", "application/json", "application/x-www-form-urlencoded"],
        correct: 1
    },
    // CSS
    {
        topic: "css",
        difficulty: "easy",
        question: "Какое свойство задаёт цвет текста?",
        answers: ["font-size", "background-color", "color", "border"],
        correct: 2
    },
    {
        topic: "css",
        difficulty: "easy",
        question: "Как выбрать все элементы с классом menu?",
        answers: [".menu", "#menu", "menu", "*menu"],
        correct: 0
    },
    {
        topic: "css",
        difficulty: "easy",
        question: "Какое свойство задаёт внутренний отступ элемента?",
        answers: ["margin", "gap", "outline", "padding"],
        correct: 3
    },
    {
        topic: "css",
        difficulty: "medium",
        question: "Как выбрать только прямых потомков li у элемента ul?",
        answers: ["ul li", "ul + li", "ul > li", "ul ~ li"],
        correct: 2
    },
    {
        topic: "css",
        difficulty: "medium",
        question: "Какое значение display создаёт блочный flex-контейнер?",
        answers: ["block", "flex", "inline", "grid"],
        correct: 1
    },
    {
        topic: "css",
        difficulty: "medium",
        question: "Какое свойство выравнивает элементы flex-контейнера вдоль главной оси?",
        answers: ["justify-content", "align-items", "align-self", "flex-wrap"],
        correct: 0
    },
    {
        topic: "css",
        difficulty: "hard",
        question: "У блока width: 200px, padding: 10px и border: 2px solid. Какова ширина с рамками при box-sizing: content-box?",
        answers: ["200px", "212px", "220px", "224px"],
        correct: 3
    },
    {
        topic: "css",
        difficulty: "hard",
        question: "Какой из этих селекторов имеет наибольшую специфичность?",
        answers: [".menu .item", "#menu a", "nav ul li a", "a:hover"],
        correct: 1
    },
    {
        topic: "css",
        difficulty: "hard",
        question: "Какой селектор выберет первый элемент p среди соседей, даже если перед ним стоит h2?",
        answers: ["p:first-child", "p:only-child", "p:first-of-type", "p:last-child"],
        correct: 2
    },
    // JavaScript
    {
        topic: "js",
        difficulty: "easy",
        question: "Какое ключевое слово объявляет переменную с блочной областью видимости, которой можно присвоить новое значение?",
        answers: ["let", "const", "var", "function"],
        correct: 0
    },
    {
        topic: "js",
        difficulty: "easy",
        question: "Как получить первый элемент массива nums?",
        answers: ["nums[1]", "nums.first", "nums(0)", "nums[0]"],
        correct: 3
    },
    {
        topic: "js",
        difficulty: "easy",
        question: "Какой метод добавляет элемент в конец массива?",
        answers: ["pop()", "push()", "shift()", "unshift()"],
        correct: 1
    },
    {
        topic: "js",
        difficulty: "medium",
        question: "Чему равно выражение 5 === \"5\"?",
        answers: ["false", "true", "5", "undefined"],
        correct: 0
    },
    {
        topic: "js",
        difficulty: "medium",
        question: "Чему равно выражение 2 + 3 + \"4\"?",
        answers: ["9 (число)", "\"234\" (строка)", "\"54\" (строка)", "54 (число)"],
        correct: 2
    },
    {
        topic: "js",
        difficulty: "medium",
        question: "Что вернёт [1, 2, 3, 4].filter(x => x % 2 === 0)?",
        answers: ["[1, 3]", "[0, 2]", "2", "[2, 4]"],
        correct: 3
    },
    {
        topic: "js",
        difficulty: "hard",
        question: "Что выведет этот код? let a = [1]; let b = a; b.push(2); console.log(a.length);",
        answers: ["1", "2", "0", "undefined"],
        correct: 1
    },
    {
        topic: "js",
        difficulty: "hard",
        question: "Чему равно выражение 0 ?? 10?",
        answers: ["0", "10", "null", "false"],
        correct: 0
    },
    {
        topic: "js",
        difficulty: "hard",
        question: "Что вернёт [1, 2, 3].reduce((sum, x) => sum + x, 10)?",
        answers: ["6", "10", "13", "16"],
        correct: 3
    },
    // C++
    {
        topic: "cpp",
        difficulty: "easy",
        question: "Какой тип из перечисленных хранит целые числа со знаком?",
        answers: ["double", "bool", "int", "float"],
        correct: 2
    },
    {
        topic: "cpp",
        difficulty: "easy",
        question: "Какой оператор используется для вывода числа в std::cout?",
        answers: [">>", "<<", "==", "&&"],
        correct: 1
    },
    {
        topic: "cpp",
        difficulty: "easy",
        question: "Как начинается однострочный комментарий в C++?",
        answers: ["#", "--", "**", "//"],
        correct: 3
    },
    {
        topic: "cpp",
        difficulty: "medium",
        question: "Чему равно выражение 7 / 2, если оба операнда имеют тип int?",
        answers: ["3.5", "4", "3", "2"],
        correct: 2
    },
    {
        topic: "cpp",
        difficulty: "medium",
        question: "Как получить адрес переменной int x?",
        answers: ["&x", "*x", "x++", "!x"],
        correct: 0
    },
    {
        topic: "cpp",
        difficulty: "medium",
        question: "Сколько раз выполнится тело цикла for (int i = 1; i < 8; i *= 2)?",
        answers: ["2", "4", "3", "7"],
        correct: 2
    },
    {
        topic: "cpp",
        difficulty: "hard",
        question: "Что выведет этот код? int x = 5; int& y = x; y += 3; std::cout << x;",
        answers: ["5", "8", "3", "0"],
        correct: 1
    },
    {
        topic: "cpp",
        difficulty: "hard",
        question: "Чему равно *(p + 2), если int a[] = {4, 7, 9}; int* p = a;?",
        answers: ["4", "7", "6", "9"],
        correct: 3
    },
    {
        topic: "cpp",
        difficulty: "hard",
        question: "Как освободить массив, созданный командой int* a = new int[5];?",
        answers: ["delete[] a;", "delete a;", "free(a);", "a = nullptr;"],
        correct: 0
    }
];
