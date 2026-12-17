// correct — индекс правильного ответа от 0 до 3.
const questions = [
    // HTML
    {
        id: 1,
        hint: "Вспомни первую букву английского слова paragraph.",
        topic: "html",
        difficulty: "easy",
        question: "Какой тег обозначает абзац?",
        answers: ["<p>", "<h1>", "<img>", "<br>"],
        correct: 0,
        explanation: "Тег <p> выделяет отдельный абзац текста."
    },
    {
        id: 2,
        topic: "html",
        difficulty: "easy",
        question: "Какой тег с атрибутом href создаёт ссылку в тексте?",
        answers: ["<div>", "<a>", "<p>", "<body>"],
        correct: 1,
        explanation: "Тег <a> создаёт ссылку, а href указывает её адрес."
    },
    {
        id: 3,
        topic: "html",
        difficulty: "easy",
        question: "Какой тег вставляет изображение на страницу?",
        answers: ["<p>", "<a>", "<img>", "<h1>"],
        correct: 2,
        explanation: "В теге <img> путь к изображению задают через src."
    },
    {
        id: 4,
        hint: "Подумай, какой текст прочитает экранный диктор, если картинка недоступна.",
        topic: "html",
        difficulty: "medium",
        question: "Какой атрибут задаёт альтернативный текст изображения?",
        answers: ["src", "href", "title", "alt"],
        correct: 3,
        explanation: "Атрибут alt содержит текстовую замену изображения."
    },
    {
        id: 5,
        topic: "html",
        difficulty: "medium",
        question: "Какой элемент создаёт нумерованный список?",
        answers: ["<ul>", "<ol>", "<li>", "<dl>"],
        correct: 1,
        explanation: "В списке <ol> браузер нумерует элементы <li>."
    },
    {
        id: 6,
        topic: "html",
        difficulty: "medium",
        question: "Какой тип поля ввода скрывает вводимые символы?",
        answers: ["password", "hidden", "text", "email"],
        correct: 0,
        explanation: "Поле password маскирует символы при вводе."
    },
    {
        id: 7,
        hint: "Нужен уникальный идентификатор конкретного элемента на странице.",
        topic: "html",
        difficulty: "hard",
        question: "С каким атрибутом поля ввода должно совпадать значение for у связанного с ним label?",
        answers: ["name", "type", "value", "id"],
        correct: 3,
        explanation: "Значение for у label должно совпадать с id нужного поля."
    },
    {
        id: 8,
        topic: "html",
        difficulty: "hard",
        question: "Какая кнопка внутри формы по умолчанию не отправляет и не сбрасывает её данные?",
        answers: ["<button>", "<button type=\"submit\">", "<button type=\"button\">", "<button type=\"reset\">"],
        correct: 2,
        explanation: "Тип button задаёт обычную кнопку без автоматической отправки формы."
    },
    {
        id: 9,
        topic: "html",
        difficulty: "hard",
        question: "Какая кодировка формы нужна для отправки файлов методом POST?",
        answers: ["text/plain", "multipart/form-data", "application/json", "application/x-www-form-urlencoded"],
        correct: 1,
        explanation: "Кодировка multipart/form-data позволяет передавать файлы вместе с полями формы."
    },
    // CSS
    {
        id: 10,
        hint: "У текста и фона разные свойства. Ищи то, которое относится к самим буквам.",
        topic: "css",
        difficulty: "easy",
        question: "Какое свойство задаёт цвет текста?",
        answers: ["font-size", "background-color", "color", "border"],
        correct: 2,
        explanation: "Свойство color задаёт цвет текста, а background-color — цвет фона."
    },
    {
        id: 11,
        topic: "css",
        difficulty: "easy",
        question: "Как выбрать все элементы с классом menu?",
        answers: [".menu", "#menu", "menu", "*menu"],
        correct: 0,
        explanation: "В CSS точка перед именем обозначает класс."
    },
    {
        id: 12,
        topic: "css",
        difficulty: "easy",
        question: "Какое свойство задаёт внутренний отступ элемента?",
        answers: ["margin", "gap", "outline", "padding"],
        correct: 3,
        explanation: "Padding задаёт расстояние от содержимого до границы элемента."
    },
    {
        id: 13,
        hint: "Пробел в селекторе допускает любую глубину вложенности. Здесь нужен один уровень.",
        topic: "css",
        difficulty: "medium",
        question: "Как выбрать только прямых потомков li у элемента ul?",
        answers: ["ul li", "ul + li", "ul > li", "ul ~ li"],
        correct: 2,
        explanation: "Знак > выбирает только непосредственных потомков."
    },
    {
        id: 14,
        topic: "css",
        difficulty: "medium",
        question: "Какое значение display создаёт блочный flex-контейнер?",
        answers: ["block", "flex", "inline", "grid"],
        correct: 1,
        explanation: "Значение flex создаёт блочный контейнер с гибкой раскладкой."
    },
    {
        id: 15,
        topic: "css",
        difficulty: "medium",
        question: "Какое свойство выравнивает элементы flex-контейнера вдоль главной оси?",
        answers: ["justify-content", "align-items", "align-self", "flex-wrap"],
        correct: 0,
        explanation: "Свойство justify-content распределяет элементы вдоль главной оси."
    },
    {
        id: 16,
        hint: "К ширине содержимого прибавь отступ и рамку с каждой стороны.",
        topic: "css",
        difficulty: "hard",
        question: "У блока width: 200px, padding: 10px и border: 2px solid. Какова ширина с рамками при box-sizing: content-box?",
        answers: ["200px", "212px", "220px", "224px"],
        correct: 3,
        explanation: "К ширине содержимого прибавляются отступы и рамки с обеих сторон. Получается 200 + 20 + 4 = 224 пикселя."
    },
    {
        id: 17,
        topic: "css",
        difficulty: "hard",
        question: "Какой из этих селекторов имеет наибольшую специфичность?",
        answers: [".menu .item", "#menu a", "nav ul li a", "a:hover"],
        correct: 1,
        explanation: "В селекторе #menu a есть идентификатор. Он даёт ему преимущество перед остальными вариантами."
    },
    {
        id: 18,
        topic: "css",
        difficulty: "hard",
        question: "Какой селектор выберет первый элемент p среди соседей, даже если перед ним стоит h2?",
        answers: ["p:first-child", "p:only-child", "p:first-of-type", "p:last-child"],
        correct: 2,
        explanation: "Псевдокласс :first-of-type выбирает первый элемент своего типа среди соседей."
    },
    // JavaScript
    {
        id: 19,
        hint: "Проверь два условия сразу — область видимости внутри блока и возможность повторного присваивания.",
        topic: "js",
        difficulty: "easy",
        question: "Какое ключевое слово объявляет переменную с блочной областью видимости, которой можно присвоить новое значение?",
        answers: ["let", "const", "var", "function"],
        correct: 0,
        explanation: "Переменная let видна в пределах блока и допускает повторное присваивание."
    },
    {
        id: 20,
        topic: "js",
        difficulty: "easy",
        question: "Как получить первый элемент массива nums?",
        answers: ["nums[1]", "nums.first", "nums(0)", "nums[0]"],
        correct: 3,
        explanation: "Индексация элементов массива начинается с нуля."
    },
    {
        id: 21,
        topic: "js",
        difficulty: "easy",
        question: "Какой метод добавляет элемент в конец массива?",
        answers: ["pop()", "push()", "shift()", "unshift()"],
        correct: 1,
        explanation: "Метод push добавляет один или несколько элементов в конец массива."
    },
    {
        id: 22,
        hint: "Строгое сравнение учитывает и значение, и тип каждого операнда.",
        topic: "js",
        difficulty: "medium",
        question: "Чему равно выражение 5 === \"5\"?",
        answers: ["false", "true", "5", "undefined"],
        correct: 0,
        explanation: "Строгое сравнение учитывает типы. Число 5 и строка «5» имеют разные типы."
    },
    {
        id: 23,
        topic: "js",
        difficulty: "medium",
        question: "Чему равно выражение 2 + 3 + \"4\"?",
        answers: ["9 (число)", "\"234\" (строка)", "\"54\" (строка)", "54 (число)"],
        correct: 2,
        explanation: "Сначала числа дают 5. Затем сложение со строкой «4» даёт строку «54»."
    },
    {
        id: 24,
        topic: "js",
        difficulty: "medium",
        question: "Что вернёт [1, 2, 3, 4].filter(x => x % 2 === 0)?",
        answers: ["[1, 3]", "[0, 2]", "2", "[2, 4]"],
        correct: 3,
        explanation: "Метод filter оставляет числа, которые делятся на 2 без остатка."
    },
    {
        id: 25,
        hint: "При присваивании массива другой переменной оба имени указывают на один объект.",
        topic: "js",
        difficulty: "hard",
        question: "Что выведет этот код? let a = [1]; let b = a; b.push(2); console.log(a.length);",
        answers: ["1", "2", "0", "undefined"],
        correct: 1,
        explanation: "Обе переменные ссылаются на один массив. После push в нём два элемента."
    },
    {
        id: 26,
        topic: "js",
        difficulty: "hard",
        question: "Чему равно выражение 0 ?? 10?",
        answers: ["0", "10", "null", "false"],
        correct: 0,
        explanation: "Оператор ?? берёт правое значение только для null или undefined. Ноль сохраняется."
    },
    {
        id: 27,
        topic: "js",
        difficulty: "hard",
        question: "Что вернёт [1, 2, 3].reduce((sum, x) => sum + x, 10)?",
        answers: ["6", "10", "13", "16"],
        correct: 3,
        explanation: "Начальное значение равно 10. После прибавления 1, 2 и 3 получается 16."
    },
    // C++
    {
        id: 28,
        hint: "Подумай, какой тип подходит для отрицательного числа без дробной части.",
        topic: "cpp",
        difficulty: "easy",
        question: "Какой тип из перечисленных хранит целые числа со знаком?",
        answers: ["double", "bool", "int", "float"],
        correct: 2,
        explanation: "Тип int хранит целые числа со знаком."
    },
    {
        id: 29,
        topic: "cpp",
        difficulty: "easy",
        question: "Какой оператор используется для вывода числа в std::cout?",
        answers: [">>", "<<", "==", "&&"],
        correct: 1,
        explanation: "Оператор << передаёт значение в поток вывода std::cout."
    },
    {
        id: 30,
        topic: "cpp",
        difficulty: "easy",
        question: "Как начинается однострочный комментарий в C++?",
        answers: ["#", "--", "**", "//"],
        correct: 3,
        explanation: "Две косые черты начинают комментарий до конца строки."
    },
    {
        id: 31,
        hint: "Сначала определи тип результата деления двух целых чисел.",
        topic: "cpp",
        difficulty: "medium",
        question: "Чему равно выражение 7 / 2, если оба операнда имеют тип int?",
        answers: ["3.5", "4", "3", "2"],
        correct: 2,
        explanation: "При делении двух целых чисел дробная часть отбрасывается."
    },
    {
        id: 32,
        topic: "cpp",
        difficulty: "medium",
        question: "Как получить адрес переменной int x?",
        answers: ["&x", "*x", "x++", "!x"],
        correct: 0,
        explanation: "Унарный оператор & возвращает адрес переменной."
    },
    {
        id: 33,
        topic: "cpp",
        difficulty: "medium",
        question: "Сколько раз выполнится тело цикла for (int i = 1; i < 8; i *= 2)?",
        answers: ["2", "4", "3", "7"],
        correct: 2,
        explanation: "Тело цикла выполняется при i, равном 1, 2 и 4. При 8 условие уже ложно."
    },
    {
        id: 34,
        hint: "Знак & в объявлении y означает, что у одной переменной теперь два имени.",
        topic: "cpp",
        difficulty: "hard",
        question: "Что выведет этот код? int x = 5; int& y = x; y += 3; std::cout << x;",
        answers: ["5", "8", "3", "0"],
        correct: 1,
        explanation: "Ссылка y обозначает ту же переменную, что и x. Прибавление 3 меняет x с 5 на 8."
    },
    {
        id: 35,
        topic: "cpp",
        difficulty: "hard",
        question: "Чему равно *(p + 2), если int a[] = {4, 7, 9}; int* p = a;?",
        answers: ["4", "7", "6", "9"],
        correct: 3,
        explanation: "Указатель p + 2 указывает на третий элемент массива со значением 9."
    },
    {
        id: 36,
        topic: "cpp",
        difficulty: "hard",
        question: "Как освободить массив, созданный командой int* a = new int[5];?",
        answers: ["delete[] a;", "delete a;", "free(a);", "a = nullptr;"],
        correct: 0,
        explanation: "Память, выделенную через new[], освобождают с помощью delete[]."
    },

    // Задания с фрагментами кода
    {
        id: 37,
        hint: "Посмотри, какой текст находится между открывающим и закрывающим тегами a.",
        topic: "html",
        difficulty: "easy",
        question: "Какой текст станет ссылкой?",
        code: "<p>Открыть\n  <a href=\"quiz.html\">тест</a>\n</p>",
        answers: ["Открыть", "тест", "quiz.html", "Открыть тест"],
        correct: 1,
        explanation: "Ссылкой становится текст между <a> и </a>. Атрибут href задаёт адрес перехода."
    },
    {
        id: 38,
        hint: "Атрибут start задаёт номер первого пункта. Дальше нумерация идёт по порядку.",
        topic: "html",
        difficulty: "medium",
        question: "Каким номером браузер по умолчанию отметит пункт «CSS»?",
        code: "<ol start=\"3\">\n  <li>HTML</li>\n  <li>CSS</li>\n</ol>",
        answers: ["1", "2", "3", "4"],
        correct: 3,
        explanation: "Атрибут start задаёт первому пункту номер 3. Следующий пункт получает номер 4."
    },
    {
        id: 39,
        hint: "Сравни disabled и readonly. Ограничение редактирования и исключение из отправки — разные свойства.",
        topic: "html",
        difficulty: "hard",
        question: "Какие данные попадут в строку запроса после нажатия кнопки?",
        code: "<form method=\"get\">\n  <input name=\"a\" value=\"1\" disabled>\n  <input name=\"b\" value=\"2\" readonly>\n  <button>OK</button>\n</form>",
        answers: ["b=2", "a=1", "a=1&b=2", "Данных не будет"],
        correct: 0,
        explanation: "Браузер пропускает поле с disabled. Поле с readonly доступно только для чтения, но его значение отправляется."
    },
    {
        id: 40,
        hint: "Определи, какая строка задаёт цвет букв, а какая отвечает за фон.",
        topic: "css",
        difficulty: "easy",
        question: "Какого цвета будет текст элемента с классом note?",
        code: ".note {\n  color: blue;\n  background: gold;\n}",
        answers: ["Золотого", "Чёрного", "Синего", "Белого"],
        correct: 2,
        explanation: "Цвет текста задаёт color. Свойство background меняет фон."
    },
    {
        id: 41,
        hint: "При трёх значениях один отступ применяется к обеим боковым сторонам.",
        topic: "css",
        difficulty: "medium",
        question: "Каким будет левый внутренний отступ?",
        code: ".card {\n  padding: 4px 8px 12px;\n}",
        answers: ["4px", "8px", "12px", "0px"],
        correct: 1,
        explanation: "При трёх значениях padding второе задаёт отступ сразу слева и справа."
    },
    {
        id: 42,
        hint: "В указанную ширину уже входят обе рамки и оба внутренних отступа.",
        topic: "css",
        difficulty: "hard",
        question: "Какова ширина области содержимого блока без отступов и рамок?",
        code: ".box {\n  box-sizing: border-box;\n  width: 120px;\n  padding: 8px;\n  border: 2px solid;\n}",
        answers: ["100px", "104px", "120px", "140px"],
        correct: 0,
        explanation: "В 120px входят отступы и рамки. Слева и справа они занимают по 10px, поэтому для содержимого остаётся 100px."
    },
    {
        id: 43,
        hint: "Сначала обнови count по строке с +=, затем вычисли аргумент console.log.",
        topic: "js",
        difficulty: "easy",
        question: "Что выведет консоль?",
        code: "let count = 2;\ncount += 3;\nconsole.log(count * 2);",
        answers: ["5", "7", "10", "23"],
        correct: 2,
        explanation: "После прибавления 3 переменная count равна 5. Умножение на 2 даёт 10."
    },
    {
        id: 44,
        hint: "Перед сложением проверь остаток от деления каждого числа на два.",
        topic: "js",
        difficulty: "medium",
        question: "Какое число выведет консоль?",
        code: "let sum = 0;\nfor (let n of [2, 5, 6]) {\n  if (n % 2 === 0) sum += n;\n}\nconsole.log(sum);",
        answers: ["2", "5", "13", "8"],
        correct: 3,
        explanation: "Условие пропускает в сумму только чётные числа 2 и 6."
    },
    {
        id: 45,
        hint: "Замыкание сохраняет n между вызовами. Учти вызов перед console.log.",
        topic: "js",
        difficulty: "hard",
        question: "Что выведет последний вызов?",
        code: "function counter() {\n  let n = 0;\n  return () => ++n;\n}\nconst next = counter();\nnext();\nconsole.log(next());",
        answers: ["0", "1", "2", "undefined"],
        correct: 2,
        explanation: "Замыкание сохраняет переменную n между вызовами. Первый вызов увеличивает её до 1, второй до 2."
    },
    {
        id: 46,
        hint: "Оператор *= записывает результат умножения обратно в переменную.",
        topic: "cpp",
        difficulty: "easy",
        question: "Что выведет этот фрагмент C++?",
        code: "int x = 4;\nx *= 3;\nstd::cout << x;",
        answers: ["12", "7", "43", "3"],
        correct: 0,
        explanation: "Оператор *= умножает текущее значение x на 3 и сохраняет результат в x."
    },
    {
        id: 47,
        hint: "Выпиши все значения i с учётом шага цикла, затем сложи их.",
        topic: "cpp",
        difficulty: "medium",
        question: "Какое число выведет программа после цикла?",
        code: "int sum = 0;\nfor (int i = 1; i <= 5; i += 2) {\n  sum += i;\n}\nstd::cout << sum;",
        answers: ["6", "15", "5", "9"],
        correct: 3,
        explanation: "Переменная i принимает значения 1, 3 и 5. Их сумма равна 9."
    },
    {
        id: 48,
        hint: "Сравни объявления x в циклах. В одном случае меняется копия, в другом — сам элемент.",
        topic: "cpp",
        difficulty: "hard",
        question: "Что выведет программа после двух циклов?",
        code: "int a[] = {2, 4};\nfor (int x : a) x++;\nfor (int& x : a) x *= 2;\nstd::cout << a[0] + a[1];",
        answers: ["6", "12", "14", "16"],
        correct: 1,
        explanation: "Первый цикл изменяет копии элементов. Во втором цикле x является ссылкой, поэтому элементы становятся равны 4 и 8."
    },

    // В заданиях на сборку строки хранятся в правильном порядке.
    {
        id: 49,
        hint: "Пункты должны находиться внутри общего контейнера списка.",
        topic: "html",
        difficulty: "easy",
        type: "order",
        question: "Собери список. Сначала HTML, затем CSS.",
        lines: [
            "<ul>",
            "  <li>HTML</li>",
            "  <li>CSS</li>",
            "</ul>"
        ],
        explanation: "Элементы li располагаются внутри ul в том порядке, в котором их нужно показать."
    },
    {
        id: 50,
        hint: "Вложенные теги закрывают в порядке, обратном открытию.",
        topic: "html",
        difficulty: "medium",
        type: "order",
        question: "Собери ссылку на главную. Внутри ссылки выдели слово «Домой» тегом strong.",
        lines: [
            "<a href=\"index.html\">",
            "  <strong>",
            "    Домой",
            "  </strong>",
            "</a>"
        ],
        explanation: "Вложенный элемент strong закрывается раньше внешней ссылки."
    },
    {
        id: 51,
        hint: "Расположи ячейки внутри строки, а строку внутри таблицы.",
        topic: "html",
        difficulty: "hard",
        type: "order",
        question: "Собери таблицу из одной строки. Сначала заголовок «Язык», затем значение HTML.",
        lines: [
            "<table>",
            "  <tr>",
            "    <th>Язык</th>",
            "    <td>HTML</td>",
            "  </tr>",
            "</table>"
        ],
        explanation: "Внутри строки tr сначала идёт ячейка заголовка th, затем ячейка данных td."
    },
    {
        id: 52,
        hint: "Селектор стоит перед фигурными скобками, а свойство — внутри них.",
        topic: "css",
        difficulty: "easy",
        type: "order",
        question: "Задай классу title синий цвет текста.",
        lines: [
            ".title {",
            "  color: blue;",
            "}"
        ],
        explanation: "Точка обозначает класс. Внутри фигурных скобок свойство color задаёт цвет текста."
    },
    {
        id: 53,
        hint: "В сокращённой записи из трёх значений среднее относится к обеим боковым сторонам.",
        topic: "css",
        difficulty: "medium",
        type: "order",
        question: "Задай классу card отступы сверху 4px, по бокам 8px и снизу 12px одной записью padding.",
        lines: [
            ".card {",
            "  padding:",
            "    4px",
            "    8px",
            "    12px;",
            "}"
        ],
        explanation: "В записи из трёх значений первое задаёт верх, второе обе стороны, третье низ."
    },
    {
        id: 54,
        hint: "Правило для класса нужно вложить в блок, который проверяет ширину экрана.",
        topic: "css",
        difficulty: "hard",
        type: "order",
        question: "При ширине экрана до 600px включительно скрой элемент с классом menu.",
        lines: [
            "@media (max-width: 600px) {",
            "  .menu {",
            "    display: none;",
            "  }",
            "}"
        ],
        explanation: "Внутри медиазапроса располагается правило для .menu. Сначала закрывается правило, затем медиазапрос."
    },
    {
        id: 55,
        hint: "До изменения переменной ей нужно присвоить начальное значение.",
        topic: "js",
        difficulty: "easy",
        type: "order",
        question: "Создай переменную со значением 3, удвой её и выведи результат.",
        lines: [
            "let x = 3;",
            "x *= 2;",
            "console.log(x);"
        ],
        explanation: "После умножения на 2 переменная x равна 6."
    },
    {
        id: 56,
        hint: "Проверь, с какой стороны от закрывающей скобки цикла стоит вывод.",
        topic: "js",
        difficulty: "medium",
        type: "order",
        question: "Собери цикл, который складывает числа от 1 до 3. Выведи сумму один раз после цикла.",
        lines: [
            "let sum = 0;",
            "for (let i = 1; i <= 3; i++) {",
            "  sum += i;",
            "}",
            "console.log(sum);"
        ],
        explanation: "Цикл прибавляет 1, 2 и 3. После цикла в консоль выводится 6."
    },
    {
        id: 57,
        hint: "Сначала определи внешнюю функцию, затем используй возвращённую ею функцию.",
        topic: "js",
        difficulty: "hard",
        type: "order",
        question: "Сначала объяви функцию makeAdder, которая возвращает функцию сложения. Затем создай addTwo и выведи 7.",
        lines: [
            "function makeAdder(n) {",
            "  return x => x + n;",
            "}",
            "const addTwo = makeAdder(2);",
            "console.log(addTwo(5));"
        ],
        explanation: "Возвращённая функция запоминает n. Вызов addTwo(5) прибавляет к 5 число 2."
    },
    {
        id: 58,
        hint: "Команда вывода должна выполняться при каждом проходе цикла.",
        topic: "cpp",
        difficulty: "easy",
        type: "order",
        question: "Собери цикл, который выводит числа от 1 до 3 с пробелами.",
        lines: [
            "for (int i = 1; i <= 3; i++) {",
            "    std::cout << i << \" \";",
            "}"
        ],
        explanation: "Счётчик начинается с 1 и увеличивается после каждого вывода. При i = 4 цикл завершается."
    },
    {
        id: 59,
        hint: "Сумму нужно создать до первого сложения и вывести после последнего.",
        topic: "cpp",
        difficulty: "medium",
        type: "order",
        question: "Объяви массив, затем переменную для суммы. Сложи элементы в цикле и выведи итог один раз.",
        lines: [
            "int a[] = {2, 4, 6};",
            "int sum = 0;",
            "for (int x : a) {",
            "    sum += x;",
            "}",
            "std::cout << sum;"
        ],
        explanation: "Цикл перебирает значения массива. После его завершения сумма равна 12."
    },
    {
        id: 60,
        hint: "Прежде чем обращаться к числу через указатель, сохрани в нём адрес переменной.",
        topic: "cpp",
        difficulty: "hard",
        type: "order",
        question: "Создай число 5, получи его адрес, увеличь число через указатель на 3 и выведи результат.",
        lines: [
            "int x = 5;",
            "int* p = &x;",
            "*p += 3;",
            "std::cout << x;"
        ],
        explanation: "Указатель p хранит адрес x. Операция *p += 3 изменяет x, поэтому выводится 8."
    },
    // Задания с вводом ответа
    {
        id: 61,
        hint: "Мысленно запиши пару тегов абзаца и сравни их начало.",
        topic: "html",
        difficulty: "easy",
        type: "input",
        question: "Какой символ ставят перед именем тега в закрывающем теге HTML?",
        answer: "/",
        explanation: "Например, абзац закрывается тегом </p>."
    },
    {
        id: 62,
        hint: "Считай только элементы li. Внешний контейнер объединяет их в список.",
        topic: "html",
        difficulty: "medium",
        type: "input",
        question: "Сколько пунктов в этом списке?",
        code: "<ul><li>Чай</li><li>Кофе</li><li>Сок</li></ul>",
        answer: "3",
        explanation: "Каждый элемент li задаёт один пункт списка."
    },
    {
        id: 63,
        hint: "Учитывай, сколько столбцов занимает каждая ячейка. При отсутствии colspan ячейка занимает один столбец.",
        topic: "html",
        difficulty: "hard",
        type: "input",
        question: "Сколько столбцов занимает первая строка таблицы?",
        code: "<tr><td colspan=\"3\">A</td><td>B</td></tr>",
        answer: "4",
        explanation: "Ячейка A занимает три столбца, а B ещё один."
    },
    {
        id: 64,
        hint: "Вспомни, как записывают селектор класса menu. Решётка используется для идентификатора.",
        topic: "css",
        difficulty: "easy",
        type: "input",
        question: "Какой символ ставят перед именем класса в CSS-селекторе?",
        answer: ".",
        explanation: "Например, .card выбирает элементы класса card."
    },
    {
        id: 65,
        hint: "Начни с верхней стороны и двигайся по часовой стрелке.",
        topic: "css",
        difficulty: "medium",
        type: "input",
        question: "Чему равен левый отступ в пикселях? Введи число.",
        code: "p { margin: 4px 8px 12px 16px; }",
        answer: "16",
        explanation: "Значения идут по часовой стрелке, начиная с верхнего отступа."
    },
    {
        id: 66,
        hint: "При content-box задана ширина содержимого. Учти отступы и рамки слева и справа.",
        topic: "css",
        difficulty: "hard",
        type: "input",
        question: "Какова ширина блока с рамкой в пикселях? Введи число.",
        code: "div { box-sizing: content-box; width: 100px; padding: 8px; border: 2px solid; }",
        answer: "120",
        explanation: "К ширине содержимого прибавляем по 8 пикселей отступа и по 2 пикселя рамки с каждой стороны."
    },
    {
        id: 67,
        hint: "Вспомни порядок выполнения арифметических действий.",
        topic: "js",
        difficulty: "easy",
        type: "input",
        question: "Что выведет код?",
        code: "console.log(2 + 3 * 4);",
        answer: "14",
        explanation: "Сначала выполняется умножение 3 на 4, затем прибавляется 2."
    },
    {
        id: 68,
        hint: "Индексы массива начинаются с нуля. Сначала найди оба элемента.",
        topic: "js",
        difficulty: "medium",
        type: "input",
        question: "Что выведет код?",
        code: "const a = [5, 8, 2];\nconsole.log(a[1] - a[2]);",
        answer: "6",
        explanation: "Индексация начинается с нуля. Из 8 вычитаем 2."
    },
    {
        id: 69,
        hint: "Записывай новое значение x после каждого прохода и используй его на следующем шаге.",
        topic: "js",
        difficulty: "hard",
        type: "input",
        question: "Что выведет код?",
        code: "let x = 1;\nfor (let i = 0; i < 3; i++) {\n    x = x * 2 + 1;\n}\nconsole.log(x);",
        answer: "15",
        explanation: "После каждой итерации x принимает значения 3, 7 и 15."
    },
    {
        id: 70,
        hint: "Найди наибольшее кратное пяти, которое не превышает 17. Сколько осталось?",
        topic: "cpp",
        difficulty: "easy",
        type: "input",
        question: "Что выведет код?",
        code: "std::cout << 17 % 5;",
        answer: "2",
        explanation: "При делении 17 на 5 остаток равен 2."
    },
    {
        id: 71,
        hint: "Проверь типы обоих операндов. При целочисленном делении дробная часть отбрасывается.",
        topic: "cpp",
        difficulty: "medium",
        type: "input",
        question: "Что выведет код?",
        code: "int a = 9;\nstd::cout << a / 2;",
        answer: "4",
        explanation: "При делении двух целых чисел дробная часть отбрасывается."
    },
    {
        id: 72,
        hint: "Ссылка и исходная переменная обозначают одну область памяти. Учти это при сложении.",
        topic: "cpp",
        difficulty: "hard",
        type: "input",
        question: "Что выведет код?",
        code: "int x = 5;\nint& y = x;\ny *= 3;\nstd::cout << x + y;",
        answer: "30",
        explanation: "Ссылка y обозначает ту же переменную, что и x. После умножения складываются 15 и 15."
    },
    // В заданиях multiple correct содержит индексы всех верных вариантов.
    {
        id: 73,
        hint: "Вспомни, как в HTML обозначают уровни заголовков от первого до шестого.",
        topic: "html",
        difficulty: "easy",
        type: "multiple",
        question: "Какие теги создают заголовки разделов страницы?",
        answers: ["<h1>", "<p>", "<h3>", "<title>"],
        correct: [0, 2],
        explanation: "Заголовки разделов обозначаются тегами от h1 до h6. title задаёт название документа."
    },
    {
        id: 74,
        hint: "Отличай контейнеры списков от тегов отдельных пунктов. Список описаний тоже считается.",
        topic: "html",
        difficulty: "medium",
        type: "multiple",
        question: "Какие элементы создают списки?",
        answers: ["<li>", "<ol>", "<ul>", "<dl>"],
        correct: [1, 2, 3],
        explanation: "ol и ul создают нумерованные и маркированные списки, dl — список описаний. li обозначает пункт."
    },
    {
        id: 75,
        hint: "Подумай, какие элементы по правилам HTML вообще не могут содержать вложенный текст.",
        topic: "html",
        difficulty: "hard",
        type: "multiple",
        question: "Какие элементы HTML не имеют закрывающего тега?",
        answers: ["<img>", "<br>", "<script>", "<input>"],
        correct: [0, 1, 3],
        explanation: "img, br и input — пустые элементы HTML. Для script нужен закрывающий тег."
    },
    {
        id: 76,
        hint: "Раздели свойства на две группы — управление цветом и управление расстояниями.",
        topic: "css",
        difficulty: "easy",
        type: "multiple",
        question: "Какие свойства задают цвет текста или фона?",
        answers: ["margin", "color", "padding", "background-color"],
        correct: [1, 3],
        explanation: "color задаёт цвет текста, а background-color — цвет фона."
    },
    {
        id: 77,
        hint: "Flex-контейнер может быть как блочным, так и строчным.",
        topic: "css",
        difficulty: "medium",
        type: "multiple",
        question: "Какие значения display включают Flexbox?",
        answers: ["flex", "grid", "inline-flex", "inline-block"],
        correct: [0, 2],
        explanation: "flex и inline-flex создают flex-контейнер."
    },
    {
        id: 78,
        hint: "Сравни вес класса, атрибута и псевдокласса. У :where() особое правило.",
        topic: "css",
        difficulty: "hard",
        type: "multiple",
        question: "Какие селекторы имеют такую же специфичность, как .card?",
        answers: ["#card", "[disabled]", ":hover", ":where(.card)"],
        correct: [1, 2],
        explanation: "Селектор атрибута и псевдокласс :hover имеют вес одного класса. У :where() вес нулевой."
    },
    {
        id: 79,
        hint: "Учитывай и старый синтаксис JavaScript, и объявления с блочной областью видимости.",
        topic: "js",
        difficulty: "easy",
        type: "multiple",
        question: "Какие ключевые слова объявляют переменные в JavaScript?",
        answers: ["let", "int", "const", "var"],
        correct: [0, 2, 3],
        explanation: "let и var объявляют переменные, а const создаёт привязку, которой нельзя присвоить новое значение."
    },
    {
        id: 80,
        hint: "Представь массив после вызова каждого метода. Проверь, изменилась ли его длина.",
        topic: "js",
        difficulty: "medium",
        type: "multiple",
        question: "Какие методы изменяют исходный массив?",
        answers: ["map()", "push()", "slice()", "pop()"],
        correct: [1, 3],
        explanation: "push добавляет элементы в конец массива, а pop удаляет последний элемент."
    },
    {
        id: 81,
        hint: "Разбери отдельно сравнение нулей с разными знаками и проверку NaN специальной функцией.",
        topic: "js",
        difficulty: "hard",
        type: "multiple",
        question: "Какие выражения возвращают true в JavaScript?",
        answers: ["NaN === NaN", "0 === -0", "null === undefined", "Number.isNaN(NaN)"],
        correct: [1, 3],
        explanation: "Строгое сравнение считает нули равными. Number.isNaN распознаёт NaN, хотя NaN не равен самому себе."
    },
    {
        id: 82,
        hint: "Отдели типы самого языка от типов, объявленных в стандартной библиотеке.",
        topic: "cpp",
        difficulty: "easy",
        type: "multiple",
        question: "Какие типы встроены в C++?",
        answers: ["int", "std::string", "double", "bool"],
        correct: [0, 2, 3],
        explanation: "int, double и bool встроены в язык. std::string определён в стандартной библиотеке."
    },
    {
        id: 83,
        hint: "Проверь, записывает ли каждое выражение результат обратно в x.",
        topic: "cpp",
        difficulty: "medium",
        type: "multiple",
        question: "Какие операторы увеличат int x на 1, если изначально x равен 5? Рассмотри каждый вариант отдельно.",
        answers: ["x + 1;", "++x;", "x += 1;", "x == 6;"],
        correct: [1, 2],
        explanation: "Инкремент и составное присваивание изменяют x. Сложение и сравнение сами по себе значение не сохраняют."
    },
    {
        id: 84,
        hint: "Проверь, даёт ли объявление доступ к исходной переменной и разрешена ли запись через этот доступ.",
        topic: "cpp",
        difficulty: "hard",
        type: "multiple",
        question: "Какие объявления позволяют менять x через p, если int x = 5?",
        answers: ["int& p = x;", "const int& p = x;", "int* p = &x;", "int p = x;"],
        correct: [0, 2],
        explanation: "Через ссылку можно присвоить значение p, а через указатель — записать его в *p. Копия хранится отдельно."
    }
];
