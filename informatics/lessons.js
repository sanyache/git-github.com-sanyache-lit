/*
 * КАТАЛОГ УРОКІВ З ІНФОРМАТИКИ
 * ============================
 * Щоб додати новий матеріал:
 *   1. Покладіть HTML-файл у відповідну папку, наприклад:
 *        informatics/cpp/visual/      — візуалізації коду C++
 *        informatics/cpp/games/       — інтерактивні ігри C++
 *        informatics/python/visual/   — візуалізації коду Python
 *        ...
 *      Назву файлу краще писати латиницею, без пробілів: bubble-sort.html
 *   2. Допишіть запис у потрібний список нижче (python або cpp).
 *
 * Поля запису:
 *   id    — унікальний ідентифікатор латиницею (буде в адресі сторінки)
 *   type  — "presentation" | "visual" | "game"
 *   title — назва картки
 *   desc  — короткий опис (необов'язково)
 *   file  — шлях до файлу відносно папки informatics/   (для власних HTML-файлів)
 *   url   — АБО посилання на Google Slides (embed-посилання з «Файл → Опублікувати в Інтернеті → Вбудувати»)
 */
window.LESSONS = {
  python: [
    {
      id: "py-if-else-quest",
      type: "game",
      title: "Python CodeQuest: розгалуження",
      desc: "Гра: 6 рівнів про if, if-else, if-elif-else та and, or, not і фінальна місія «Збери програму».",
      file: "python/games/if-else-game.html"
    },
    {
      id: "py-range-adventure",
      type: "game",
      title: "Місія RANGE()",
      desc: "Пригода з 5 локацій: функція range() — параметри start, stop і step.",
      file: "python/games/range-adventure/index.html"
    },
    {
      id: "py-while-intro",
      type: "game",
      title: "Таємниця циклу while",
      desc: "Місія з 6 локацій: цикл while, break і continue, фінальна гра «Відгадай число».",
      file: "python/games/while-intro/index.html"
    },
    {
      id: "py-sorting-test",
      type: "game",
      title: "Тест: алгоритми сортування",
      desc: "15 завдань про Bubble sort, Selection sort та Insertion sort: теорія, трасування, код Python, порівняння. Результат одразу на екрані й надсилається вчителю.",
      file: "python/games/sorting-test.html"
    },
    {
      id: "py-substring-count",
      type: "visual",
      title: "Скільки разів підрядок входить у рядок",
      desc: "Тривіальний пошук входжень: підрядок рухається під рядком, збіги й розбіжності символів, break і else у циклі for, лічильник counter. Свої рядок і підрядок, код на Python.",
      file: "python/visual/substring-count.html"
    }
    // Приклад:
    // { id: "py-bubble", type: "visual", title: "Сортування бульбашкою", desc: "Покрокова робота алгоритму", file: "python/visual/bubble-sort.html" },
  ],

  cpp: [
    {
      id: "cpp-stairs",
      type: "visual",
      title: "Зайчик і сходинки",
      desc: "Динамічне програмування: кількість способів піднятися сходами (числа Фібоначчі).",
      file: "cpp/visual/zaichyk-skhodynky.html"
    },
    {
      id: "cpp-grasshopper",
      type: "visual",
      title: "Коник: найдешевший шлях",
      desc: "Динамічне програмування: мінімальна вартість шляху та відновлення відповіді.",
      file: "cpp/visual/konyk-shliakh.html"
    },
    {
      id: "cpp-hanoi",
      type: "visual",
      title: "Ханойська вежа",
      desc: "Рекурсія: стержні, стек викликів, комірки пам'яті та дерево рекурсивних викликів.",
      file: "cpp/visual/hanoi-tower.html"
    },
    {
      id: "cpp-array-methods",
      type: "visual",
      title: "Масив під лупою",
      desc: "push_back, pop_back, push_front, pop_front, insert, erase: скільки елементів зсувається і чому O(1) або O(n).",
      file: "cpp/visual/array-methods.html"
    },
    {
      id: "cpp-sparse-table",
      type: "visual",
      title: "Sparse table простою мовою",
      desc: "Максимум на відрізку за O(1): чому не працюють префікси, перекриття блоків, довжини 1, 2, 4, 8…, побудова таблиці й код на C++.",
      file: "cpp/visual/sparse-table.html"
    },
    {
      id: "cpp-robot-coins",
      type: "visual",
      title: "Робот і золоті монети",
      desc: "Динамічне програмування: робот іде вниз або вправо, таблиця val[i][j] заповнюється крок за кроком, відновлення найкращого маршруту.",
      file: "cpp/visual/robot-with-val.html"
    },
    {
      id: "cpp-backpack",
      type: "visual",
      title: "Рюкзак грабіжника",
      desc: "Задача про рюкзак (0/1): покрокове заповнення таблиці val[i][j], вибір «брати чи не брати» і які товари потрапили в рюкзак.",
      file: "cpp/visual/backpack.html"
    },
    {
      id: "cpp-graph-intro",
      type: "presentation",
      title: "Теорія графів",
      desc: "Вершини й ребра, степінь, шляхи й цикли, зв'язність, дерева, орієнтовані та зважені графи, матриця і список суміжності.",
      file: "cpp/presentations/graph-intro.html"
    },
    {
      id: "cpp-segment-tree",
      type: "visual",
      title: "Дерево відрізків",
      desc: "Segment tree покроково: побудова build, сума на відрізку sum і зміна елемента update — дерево, пояснення та код на C++.",
      file: "cpp/visual/segment-tree.html"
    },
    {
      id: "cpp-graph-dfs-bfs",
      type: "visual",
      title: "Обхід графа DFS і BFS",
      desc: "Обхід у глибину і в ширину покроково: стек чи черга, масив visited, список суміжності adj і код на C++. Уся різниця — у двох рядках.",
      file: "cpp/visual/graph-dfs-bfs.html"
    },
    {
      id: "cpp-dijkstra-pq",
      type: "visual",
      title: "Дейкстра з пріоритетною чергою",
      desc: "Алгоритм Дейкстри покроково: граф і масив dist, priority_queue як піраміда-дерево і як масив, код функції shortest_path і змінні.",
      file: "cpp/visual/dijkstra-pq.html"
    },
    {
      id: "cpp-floyd-warshall",
      type: "visual",
      title: "Алгоритм Флойда — Воршелла",
      desc: "Найкоротші відстані між усіма парами вершин: граф, матриця dist, три цикли k, i, j покроково, маршрути і складність O(V³).",
      file: "cpp/visual/floyd-warshall.html"
    },
    {
      id: "cpp-brackets-stack",
      type: "visual",
      title: "Перевірка коректності дужкової послідовності",
      desc: "Стек для дужок ( ) і [ ]: відкриваючі дужки йдуть у стек, закриваюча забирає з вершини свою пару. Покроково з підсвіткою рядка коду C++, свій рядок і готові приклади.",
      file: "cpp/visual/brackets-stack.html"
    },
    {
      id: "cpp-dfs-cycle",
      type: "visual",
      title: "Пошук циклу в орієнтованому графі (DFS)",
      desc: "Обхід у глибину з трьома кольорами вершин: білі, сірі, чорні. Покроково з підсвіткою рядка коду C++, масив visited, стек викликів, сусіди вершини. Можна змінювати ребра графа.",
      file: "cpp/visual/dfs-cycle.html"
    },
    {
      id: "cpp-queue-array",
      type: "visual",
      title: "Реалізація черги на масиві",
      desc: "Черга в їдальні: масив q з індексами head і tail. Учні стають у кінець черги й виходять з початку, покроково з підсвіткою рядка коду C++, змінними та виводом. Свої вхідні дані.",
      file: "cpp/visual/queue-array.html"
    },
    {
      id: "cpp-dp-test",
      type: "game",
      title: "Тест з динамічного програмування",
      desc: "9 завдань за уроками «Зайчик», «Коник», «Робот і монети», «Рюкзак»: заповнення таблиць, пошук помилки, режими «Контроль» і «Тренування», оцінка за 12-бальною шкалою.",
      file: "cpp/games/dp-test.html"
    },
    {
      id: "cpp-graph-test",
      type: "game",
      title: "Тест з основ теорії графів",
      desc: "12 завдань: властивості графа, матриця суміжності, обхід BFS і DFS на графі, пошук помилки, Дейкстра, крок Флойда — Воршелла. Кілька варіантів, вхід за кодом доступу, оцінка за 12-бальною шкалою.",
      file: "cpp/games/graph-test.html"
    }
  ]
};

window.LESSON_TYPES = {
  presentation: { title: "Презентації",    icon: "easel-outline" },
  visual:       { title: "Візуалізації коду", icon: "code-slash-outline" },
  game:         { title: "Інтерактивні ігри", icon: "game-controller-outline" }
};

window.LESSON_LANGS = {
  python: { title: "Python", page: "python.html" },
  cpp:    { title: "C++",    page: "cpp.html" }
};
