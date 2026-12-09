(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const screens = ["intro-screen", "map-screen", "game-screen", "complete-screen", "final-screen"];
  /* Кожне завдання має 3 варіанти: [варіант 1, варіант 2, варіант 3].
     Варіант обирається випадково на початку гри і однаковий для всіх завдань. */
  const VARIANTS = 3;
  const missions = [
    {
      title: "Три ключі від лабораторії", icon: "🗝️", description: "Навчись читати три форми range().",
      tip: "range(stop) починається з 0. У range(start, stop) початок задаєш сам. stop не включається.",
      tasks: [
        [
          {q:"Яку послідовність створить range(5)?",code:"range(5)",opts:["0, 1, 2, 3, 4","1, 2, 3, 4, 5","0, 1, 2, 3, 4, 5"],a:0,why:"Коли вказано лише stop, початок дорівнює 0. Число 5 не включається.",hint:"Згадай: якщо start не вказаний, Python використовує 0."},
          {q:"Яку послідовність створить range(4)?",code:"range(4)",opts:["0, 1, 2, 3","1, 2, 3, 4","0, 1, 2, 3, 4"],a:0,why:"Коли вказано лише stop, початок дорівнює 0. Число 4 не включається.",hint:"Згадай: якщо start не вказаний, Python використовує 0."},
          {q:"Яку послідовність створить range(6)?",code:"range(6)",opts:["1, 2, 3, 4, 5, 6","0, 1, 2, 3, 4, 5","0, 1, 2, 3, 4, 5, 6"],a:1,why:"Коли вказано лише stop, початок дорівнює 0. Число 6 не включається.",hint:"Згадай: якщо start не вказаний, Python використовує 0."}
        ],
        [
          {q:"Яку послідовність створить range(2, 7)?",code:"range(2, 7)",opts:["0, 1, 2, 3, 4, 5, 6","2, 3, 4, 5, 6","2, 3, 4, 5, 6, 7"],a:1,why:"Починаємо з 2 і рухаємося з кроком 1, зупиняючись перед 7.",hint:"Перше число — 2. Останнє можливе — на одиницю менше за 7."},
          {q:"Яку послідовність створить range(3, 8)?",code:"range(3, 8)",opts:["3, 4, 5, 6, 7","3, 4, 5, 6, 7, 8","0, 1, 2, 3, 4, 5, 6, 7"],a:0,why:"Починаємо з 3 і рухаємося з кроком 1, зупиняючись перед 8.",hint:"Перше число — 3. Останнє можливе — на одиницю менше за 8."},
          {q:"Яку послідовність створить range(4, 9)?",code:"range(4, 9)",opts:["4, 5, 6, 7, 8, 9","0, 1, 2, 3, 4, 5, 6, 7, 8","4, 5, 6, 7, 8"],a:2,why:"Починаємо з 4 і рухаємося з кроком 1, зупиняючись перед 9.",hint:"Перше число — 4. Останнє можливе — на одиницю менше за 9."}
        ],
        [
          {q:"Яку послідовність створить range(1, 10, 2)?",code:"range(1, 10, 2)",opts:["1, 3, 5, 7, 9","1, 2, 3, 4, 5, 6, 7, 8, 9","1, 3, 5, 7, 9, 11"],a:0,why:"Починаємо з 1 і щоразу додаємо 2. Число 10 не включається.",hint:"Почни з 1 та кілька разів додай крок 2, не доходячи до 10."},
          {q:"Яку послідовність створить range(0, 10, 3)?",code:"range(0, 10, 3)",opts:["0, 3, 6, 9","3, 6, 9","0, 3, 6, 9, 12"],a:0,why:"Починаємо з 0 і щоразу додаємо 3: 0, 3, 6, 9. Наступне число 12 вже більше за 10.",hint:"Почни з 0 та кілька разів додай крок 3, не доходячи до 10."},
          {q:"Яку послідовність створить range(2, 11, 4)?",code:"range(2, 11, 4)",opts:["2, 6","2, 6, 10, 14","2, 6, 10"],a:2,why:"Починаємо з 2 і додаємо 4: 2, 6, 10. Число 10 менше за 11, тому воно входить.",hint:"Почни з 2 та кілька разів додай крок 4, не доходячи до 11."}
        ]
      ]
    },
    {
      title:"Міст числових кроків",icon:"🌉",description:"Навчись керувати кроком step і рухатися назад.",
      tip:"Додатний step збільшує числа, від’ємний — зменшує. Для руху назад start має бути більшим за stop.",
      tasks:[
        [
          {q:"Які числа надрукує цей цикл?",code:"for i in range(2, 12, 3):\n    print(i, end=' ')",opts:["2 3 4 5 6 7 8 9 10 11","2 5 8","2 5 8 11"],a:2,why:"Починаємо з 2 і додаємо 3: 2, 5, 8, 11. Число 11 менше за 12, тому теж друкується.",hint:"Почни з 2 і додавай 3. Перевір, чи 11 менше за 12."},
          {q:"Які числа надрукує цей цикл?",code:"for i in range(1, 13, 4):\n    print(i, end=' ')",opts:["1 5 9","1 5 9 13","1 4 7 10"],a:0,why:"Починаємо з 1 і додаємо 4: 1, 5, 9. Наступне число 13 дорівнює stop, тому не друкується.",hint:"Почни з 1 і додавай 4. Чи входить 13, якщо stop = 13?"},
          {q:"Які числа надрукує цей цикл?",code:"for i in range(3, 20, 5):\n    print(i, end=' ')",opts:["3 8 13","3 8 13 18","5 10 15"],a:1,why:"Починаємо з 3 і додаємо 5: 3, 8, 13, 18. Число 18 менше за 20, тому теж друкується.",hint:"Почни з 3 і додавай 5, поки число менше за 20."}
        ],
        [
          {q:"Який результат виконання коду?",code:"for i in range(10, 0, -2):\n    print(i, end=' ')",opts:["10 8 6 4 2","10 8 6 4 2 0","0 2 4 6 8"],a:0,why:"Крок -2 зменшує число. До 0 не доходимо, бо stop не включається.",hint:"Віднімай 2 від 10, доки наступне число залишається більшим за 0."},
          {q:"Який результат виконання коду?",code:"for i in range(9, 0, -3):\n    print(i, end=' ')",opts:["9 6 3 0","9 6 3","3 6 9"],a:1,why:"Крок -3 зменшує число: 9, 6, 3. До 0 не доходимо, бо stop не включається.",hint:"Віднімай 3 від 9, доки наступне число залишається більшим за 0."},
          {q:"Який результат виконання коду?",code:"for i in range(12, 2, -4):\n    print(i, end=' ')",opts:["12 8 4","12 8 4 0","12 8"],a:0,why:"Крок -4 зменшує число: 12, 8, 4. Наступне число 0 вже менше за stop = 2.",hint:"Віднімай 4 від 12, доки наступне число залишається більшим за 2."}
        ],
        [
          {q:"Який виклик range() виведе 9, 6, 3?",code:"",opts:["range(9, 3, -3)","range(9, 2, -3)","range(9, 0, 3)"],a:1,why:"Потрібен від’ємний крок -3, а stop має бути меншим за 3, щоб число 3 потрапило до послідовності.",hint:"Потрібен крок -3. Пам’ятай, що stop не включається."},
          {q:"Який виклик range() виведе 10, 7, 4, 1?",code:"",opts:["range(10, 1, -3)","range(10, 0, -3)","range(10, 0, 3)"],a:1,why:"Потрібен від’ємний крок -3, а stop має бути меншим за 1, щоб число 1 потрапило до послідовності.",hint:"Потрібен крок -3. Пам’ятай, що stop не включається."},
          {q:"Який виклик range() виведе 20, 15, 10, 5?",code:"",opts:["range(20, 4, -5)","range(20, 5, -5)","range(5, 21, 5)"],a:0,why:"Потрібен від’ємний крок -5, а stop має бути меншим за 5, щоб число 5 потрапило до послідовності.",hint:"Потрібен крок -5. Пам’ятай, що stop не включається."}
        ]
      ]
    },
    {
      title:"Лабораторія виправлень",icon:"🛠️",description:"Знайди помилки в командах Баг-Х.",
      tip:"Щоб включити потрібне останнє число, зазвичай встановлюй stop на одиницю далі (для цілого кроку 1).",
      tasks:[
        [
          {q:"Потрібно надрукувати числа від 1 до 10 включно. Як виправити код?",code:"for i in range(1, 10):\n    print(i)",opts:["range(1, 11)","range(0, 10)","Залишити без змін"],a:0,why:"Число 10 має потрапити до послідовності, тому stop дорівнює 11.",hint:"stop не включається. Яке значення має стояти після 10?"},
          {q:"Потрібно надрукувати числа від 0 до 5 включно. Як виправити код?",code:"for i in range(5):\n    print(i)",opts:["range(1, 6)","range(6)","Залишити без змін"],a:1,why:"Число 5 має потрапити до послідовності, тому stop дорівнює 6: range(6) дає 0, 1, 2, 3, 4, 5.",hint:"stop не включається. Яке значення має стояти після 5?"},
          {q:"Потрібно надрукувати числа від 3 до 8 включно. Як виправити код?",code:"for i in range(3, 8):\n    print(i)",opts:["range(3, 9)","range(4, 9)","Залишити без змін"],a:0,why:"Число 8 має потрапити до послідовності, тому stop дорівнює 9. Початок 3 змінювати не треба.",hint:"stop не включається. Яке значення має стояти після 8?"}
        ],
        [
          {q:"Потрібно отримати 5, 10, 15, 20. Який виклик правильний?",code:"",opts:["range(5, 20, 5)","range(5, 21, 5)","range(5, 21)"],a:1,why:"Крок 5, а stop = 21, щоб число 20 було включене.",hint:"Крок має бути 5. Зроби stop трохи більшим за 20."},
          {q:"Потрібно отримати 3, 6, 9, 12. Який виклик правильний?",code:"",opts:["range(3, 13, 3)","range(3, 12, 3)","range(0, 13, 3)"],a:0,why:"Початок 3, крок 3, а stop = 13, щоб число 12 було включене.",hint:"Крок має бути 3. Зроби stop трохи більшим за 12."},
          {q:"Потрібно отримати 10, 20, 30, 40. Який виклик правильний?",code:"",opts:["range(10, 40, 10)","range(10, 41)","range(10, 41, 10)"],a:2,why:"Крок 10, а stop = 41, щоб число 40 було включене.",hint:"Крок має бути 10. Зроби stop трохи більшим за 40."}
        ],
        [
          {q:"Потрібно отримати 8, 6, 4, 2. Який виклик правильний?",code:"",opts:["range(8, 2, -2)","range(8, 1, -2)","range(8, 1, 2)"],a:1,why:"Використовуємо від’ємний крок -2 і stop = 1, щоб 2 увійшло до послідовності.",hint:"Рухаємося назад, отже step від’ємний. Число 2 має бути більшим за stop."},
          {q:"Потрібно отримати 9, 7, 5, 3. Який виклик правильний?",code:"",opts:["range(9, 2, -2)","range(9, 3, -2)","range(9, 2, 2)"],a:0,why:"Використовуємо від’ємний крок -2 і stop = 2, щоб 3 увійшло до послідовності.",hint:"Рухаємося назад, отже step від’ємний. Число 3 має бути більшим за stop."},
          {q:"Потрібно отримати 6, 5, 4, 3, 2, 1. Який виклик правильний?",code:"",opts:["range(6, 1, -1)","range(6, 0)","range(6, 0, -1)"],a:2,why:"Використовуємо від’ємний крок -1 і stop = 0, щоб 1 увійшло до послідовності. Без кроку -1 послідовність буде порожньою.",hint:"Рухаємося назад, отже step від’ємний. Число 1 має бути більшим за stop."}
        ]
      ]
    },
    {
      title:"Робот-кур’єр",icon:"🤖",description:"Склади команди для робота та його маршрутів.",
      tip:"Під час складання range() перевір три речі: звідки стартуємо, перед яким числом зупиняємося і яким кроком рухаємося.",
      tasks:[
        [
          {q:"Робот має відвідати кімнати з номерами від 0 до 6. Що записати замість пропуску?",code:"for room in range(____):\n    print(room)",type:"input",answers:["7","range(7)"],display:"Введи значення stop або весь виклик range().",why:"range(7) створює числа від 0 до 6.",hint:"Потрібно отримати 7 чисел: 0, 1, 2, 3, 4, 5, 6."},
          {q:"Робот має відвідати кімнати з номерами від 0 до 9. Що записати замість пропуску?",code:"for room in range(____):\n    print(room)",type:"input",answers:["10","range(10)"],display:"Введи значення stop або весь виклик range().",why:"range(10) створює числа від 0 до 9.",hint:"Потрібно отримати 10 чисел: 0, 1, 2, …, 9."},
          {q:"Робот має відвідати кімнати з номерами від 0 до 4. Що записати замість пропуску?",code:"for room in range(____):\n    print(room)",type:"input",answers:["5","range(5)"],display:"Введи значення stop або весь виклик range().",why:"range(5) створює числа від 0 до 4.",hint:"Потрібно отримати 5 чисел: 0, 1, 2, 3, 4."}
        ],
        [
          {q:"Робот збирає парні числа від 2 до 20 включно. Який виклик потрібен?",code:"for i in range(?, ?, ?):\n    print(i)",opts:["range(2, 20, 2)","range(2, 21, 2)","range(0, 21, 2)"],a:1,why:"Початок 2, stop 21, крок 2. Так отримаємо 2, 4, ..., 20.",hint:"Початок 2, крок 2. Щоб включити 20, stop має бути більшим за 20."},
          {q:"Робот збирає числа, кратні 5, від 5 до 30 включно. Який виклик потрібен?",code:"for i in range(?, ?, ?):\n    print(i)",opts:["range(5, 31, 5)","range(5, 30, 5)","range(0, 31, 5)"],a:0,why:"Початок 5, stop 31, крок 5. Так отримаємо 5, 10, ..., 30.",hint:"Початок 5, крок 5. Щоб включити 30, stop має бути більшим за 30."},
          {q:"Робот збирає непарні числа від 1 до 15 включно. Який виклик потрібен?",code:"for i in range(?, ?, ?):\n    print(i)",opts:["range(1, 15, 2)","range(0, 16, 2)","range(1, 16, 2)"],a:2,why:"Початок 1, stop 16, крок 2. Так отримаємо 1, 3, ..., 15.",hint:"Початок 1, крок 2. Щоб включити 15, stop має бути більшим за 15."}
        ],
        [
          {q:"Робот повертається назад: 15, 13, 11, 9, 7, 5. Який виклик правильний?",code:"",opts:["range(15, 5, -2)","range(15, 4, -2)","range(15, 4, 2)"],a:1,why:"Крок -2, а stop = 4, тому останнім числом буде 5.",hint:"Використай від’ємний крок і stop, менший за 5."},
          {q:"Робот повертається назад: 12, 9, 6, 3. Який виклик правильний?",code:"",opts:["range(12, 3, -3)","range(12, 2, -3)","range(12, 2, 3)"],a:1,why:"Крок -3, а stop = 2, тому останнім числом буде 3.",hint:"Використай від’ємний крок і stop, менший за 3."},
          {q:"Робот повертається назад: 20, 16, 12, 8, 4. Який виклик правильний?",code:"",opts:["range(20, 3, -4)","range(20, 4, -4)","range(4, 21, 4)"],a:0,why:"Крок -4, а stop = 3, тому останнім числом буде 4.",hint:"Використай від’ємний крок і stop, менший за 4."}
        ]
      ]
    },
    {
      title:"Ядро системи",icon:"💎",description:"Фінальна перевірка: доведи, що ти майстер range().",
      tip:"Ти вже знаєш головне: start входить, stop не входить, step задає напрямок і величину кроку.",
      tasks:[
        [
          {q:"Скільки разів виконається цикл?",code:"for i in range(3, 15, 3):",opts:["3","4","5","6"],a:1,why:"Значення i: 3, 6, 9, 12. Отже, чотири повторення.",hint:"Випиши всі числа, починаючи з 3 і додаючи 3, поки не досягнеш 15."},
          {q:"Скільки разів виконається цикл?",code:"for i in range(2, 20, 4):",opts:["3","4","5","6"],a:2,why:"Значення i: 2, 6, 10, 14, 18. Отже, п’ять повторень.",hint:"Випиши всі числа, починаючи з 2 і додаючи 4, поки не досягнеш 20."},
          {q:"Скільки разів виконається цикл?",code:"for i in range(10, 0, -3):",opts:["3","4","5","6"],a:1,why:"Значення i: 10, 7, 4, 1. Отже, чотири повторення.",hint:"Випиши всі числа, починаючи з 10 і віднімаючи 3, поки число більше за 0."}
        ],
        [
          {q:"Який список утворить list(range(5, 0, -1))?",code:"list(range(5, 0, -1))",opts:["[5, 4, 3, 2, 1]","[5, 4, 3, 2, 1, 0]","[0, 1, 2, 3, 4]"],a:0,why:"Крок -1, а 0 не включається.",hint:"Рухайся від 5 вниз до числа, яке ще більше за 0."},
          {q:"Який список утворить list(range(4, -1, -1))?",code:"list(range(4, -1, -1))",opts:["[4, 3, 2, 1, 0]","[4, 3, 2, 1]","[4, 3, 2, 1, 0, -1]"],a:0,why:"Крок -1, а -1 не включається, тому останнє число — 0.",hint:"Рухайся від 4 вниз до числа, яке ще більше за -1."},
          {q:"Який список утворить list(range(6, 1, -1))?",code:"list(range(6, 1, -1))",opts:["[6, 5, 4, 3, 2, 1]","[1, 2, 3, 4, 5, 6]","[6, 5, 4, 3, 2]"],a:2,why:"Крок -1, а 1 не включається, тому останнє число — 2.",hint:"Рухайся від 6 вниз до числа, яке ще більше за 1."}
        ],
        [
          {q:"Який виклик створить послідовність 4, 7, 10, 13?",code:"",opts:["range(4, 13, 3)","range(4, 14, 3)","range(4, 15, 2)"],a:1,why:"Починаємо з 4, крок 3, stop = 14 — число 14 не включається.",hint:"Після 13 наступне число — 16. Вибери stop між 13 і 16."},
          {q:"Який виклик створить послідовність 1, 5, 9, 13, 17?",code:"",opts:["range(1, 18, 4)","range(1, 17, 4)","range(1, 18, 3)"],a:0,why:"Починаємо з 1, крок 4, stop = 18 — число 17 входить, а 21 уже ні.",hint:"Після 17 наступне число — 21. Вибери stop між 17 і 21."},
          {q:"Який виклик створить послідовність 6, 8, 10, 12?",code:"",opts:["range(6, 12, 2)","range(6, 14, 3)","range(6, 13, 2)"],a:2,why:"Починаємо з 6, крок 2, stop = 13 — число 12 входить, а 14 уже ні.",hint:"Після 12 наступне число — 14. Вибери stop між 12 і 14."}
        ],
        [
          {q:"Що виведе цей код?",code:"for i in range(4):\n    print(i * 2, end=' ')",opts:["0 2 4 6","2 4 6 8","0 1 2 3"],a:0,why:"i набуває значень 0, 1, 2, 3. Після множення на 2 отримаємо 0, 2, 4, 6.",hint:"Спочатку знайди значення i, а потім помнож кожне на 2."},
          {q:"Що виведе цей код?",code:"for i in range(1, 4):\n    print(i * 3, end=' ')",opts:["0 3 6","3 6 9","3 6 9 12"],a:1,why:"i набуває значень 1, 2, 3. Після множення на 3 отримаємо 3, 6, 9.",hint:"Спочатку знайди значення i, а потім помнож кожне на 3."},
          {q:"Що виведе цей код?",code:"for i in range(3):\n    print(i + 5, end=' ')",opts:["5 6 7","0 1 2","5 6 7 8"],a:0,why:"i набуває значень 0, 1, 2. Після додавання 5 отримаємо 5, 6, 7.",hint:"Спочатку знайди значення i, а потім додай до кожного 5."}
        ],
        [
          {q:"Що поверне range(10, 2, 2)?",code:"range(10, 2, 2)",opts:["10, 8, 6, 4","10, 12","Порожню послідовність"],a:2,why:"Крок додатний, але start більший за stop. Рух у бік stop неможливий, тому послідовність порожня.",hint:"Крок +2 збільшує число. Чи можна так дійти від 10 до 2?"},
          {q:"Що поверне range(5, 5)?",code:"range(5, 5)",opts:["5","Порожню послідовність","0, 1, 2, 3, 4"],a:1,why:"start дорівнює stop, а stop не включається, тому в послідовності немає жодного числа.",hint:"Перше число мало б бути 5. Але чи входить stop = 5?"},
          {q:"Що поверне range(1, 8, -1)?",code:"range(1, 8, -1)",opts:["Порожню послідовність","1, 0, -1, -2, ...","7, 6, 5, 4, 3, 2, 1"],a:0,why:"Крок від’ємний, але start менший за stop. Рухаючись назад від 1, до 8 не дійти, тому послідовність порожня.",hint:"Крок -1 зменшує число. Чи можна так дійти від 1 до 8?"}
        ]
      ]
    }
  ];

  const MAX = missions.reduce((s,m)=>s+m.tasks.length*10+10,0); // 10 за завдання + 10 за локацію
  let variant=Math.floor(Math.random()*VARIANTS), scored=new Set();
  const task=(l,t)=>missions[l].tasks[t][variant];
  let score=0, completed=0, level=0, taskIndex=0, selected=null, answered=false, hintUsed=false, soundOn=false;
  const audioCtx = window.AudioContext ? new AudioContext() : null;
  function beep(freq=520,duration=.08){if(!soundOn||!audioCtx)return;try{if(audioCtx.state==="suspended")audioCtx.resume();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=freq;o.type="sine";g.gain.value=.045;o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+duration)}catch(e){}}
  function showScreen(id){screens.forEach(s=>$("#"+s).classList.toggle("active",s===id));window.scrollTo({top:0,behavior:"smooth"});}
  function updateStats(){$("#score").textContent=score;$("#stars").textContent=completed+"/5";$("#game-score").textContent=score;$("#progress-label").textContent=completed+" із 5 місій";$("#progress-bar").style.width=(completed/5*100)+"%";$("#module-icons").innerHTML=missions.map((_,i)=>`<span class="${i<completed?"filled":""}">${i<completed?"★":"○"}</span>`).join("");}
  function updateMap(){document.querySelectorAll(".location-node").forEach((node,i)=>{node.classList.toggle("done",i<completed);node.classList.toggle("locked",i>completed);node.classList.toggle("current",i===completed);node.querySelector("em").textContent=i<completed?"Пройдена":i===completed?"Відкрита":"Заблокована";node.querySelector(".node-emoji").textContent=i<completed?"⭐":missions[i].icon;});$("#continue-btn").textContent=completed===5?"Переглянути результат →":"До доступної місії →";updateStats();}
  function startLevel(n){if(n>completed||n>=5)return;level=n;taskIndex=0;renderTask();showScreen("game-screen");}
  function renderTask(){const m=missions[level],t=task(level,taskIndex);selected=null;answered=false;hintUsed=false;$("#mission-number").textContent=`МІСІЯ ${level+1} / 5 · ВАРІАНТ ${variant+1}`;$("#mission-progress-bar").style.width=((taskIndex/m.tasks.length)*100)+"%";$("#mission-art").textContent=m.icon;$("#mission-kicker").textContent=`ЛОКАЦІЯ ${level+1} · ВИПРОБУВАННЯ`;$("#mission-title").textContent=m.title;$("#mission-description").textContent=m.description;$("#challenge-counter").textContent=`ЗАВДАННЯ ${taskIndex+1} / ${m.tasks.length}`;$("#question-text").textContent=t.q;$("#question-extra").innerHTML=t.code?`<pre class="code-box">${escapeHtml(t.code.replace(/\\n/g,"\n"))}</pre>`:"";$("#feedback").className="feedback";$("#feedback").textContent="";$("#tip-text").textContent=m.tip;$("#hint-btn").disabled=false;$("#hint-btn").classList.remove("hidden");$("#check-btn").classList.remove("hidden");$("#next-btn").classList.add("hidden");
    const area=$("#answer-area");area.innerHTML="";
    if(t.type==="input"){const input=document.createElement("input");input.className="answer-input";input.id="typed-answer";input.placeholder=t.display;input.autocomplete="off";input.setAttribute("aria-label","Ваша відповідь");area.appendChild(input);}
    else t.opts.forEach((opt,i)=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.innerHTML=`<span class="option-letter">${String.fromCharCode(65+i)}</span><span>${escapeHtml(opt)}</span>`;b.addEventListener("click",()=>{if(answered)return;selected=i;area.querySelectorAll(".answer-option").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");});area.appendChild(b);});
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function checkAnswer(){if(answered)return;const t=task(level,taskIndex),key=level+"-"+taskIndex,repeat=scored.has(key);let correct=false;if(t.type==="input"){const val=$("#typed-answer").value.trim().replace(/\s/g,"").toLowerCase();correct=t.answers.some(a=>a.replace(/\s/g,"").toLowerCase()===val);}else correct=selected===t.a;if(t.type!=="input"&&selected===null){$("#feedback").className="feedback bad";$("#feedback").textContent="Спочатку обери один варіант відповіді.";return;}if(t.type==="input"&&!$("#typed-answer").value.trim()){ $("#feedback").className="feedback bad";$("#feedback").textContent="Введи відповідь у поле.";return;}
    answered=true;scored.add(key);const fb=$("#feedback");if(correct){const points=repeat?0:hintUsed?7:10;score+=points;fb.className="feedback good";fb.textContent=repeat?`✓ Правильно! (Повторна спроба — бали не нараховуються.) ${t.why}`:`✓ Правильно! +${points} балів. ${t.why}`;beep(760,.12);}else{fb.className="feedback bad";fb.textContent=`✗ Не зовсім. ${t.why}`;beep(220,.16);}
    if(t.type!=="input"){const opts=$("#answer-area").querySelectorAll(".answer-option");opts.forEach((b,i)=>{if(i===t.a)b.classList.add("correct");else if(i===selected&&!correct)b.classList.add("wrong");});}
    $("#check-btn").classList.add("hidden");$("#next-btn").classList.remove("hidden");$("#hint-btn").classList.add("hidden");$("#game-score").textContent=score;
  }
  function showHint(){const t=task(level,taskIndex);hintUsed=true;$("#tip-text").textContent="Підказка: "+t.hint;$("#hint-btn").disabled=true;$("#hint-btn").textContent="Підказку використано";}
  function nextTask(){if(taskIndex<missions[level].tasks.length-1){taskIndex++;renderTask();}else completeLevel();}
  function completeLevel(){if(level===completed){completed++;score+=10;}updateStats();$("#complete-icon").textContent=level===4?"🏆":"🌟";$("#complete-title").textContent=level===4?"Ти врятував цифровий світ!":"Чудова робота!";$("#complete-text").textContent=level===4?"Усі п’ять модулів відновлено. Ти став Майстром циклів Python!":"Ти відновив модуль «"+missions[level].title+"». Наступна локація вже чекає!";$("#earned-points").textContent="+10";$("#earned-stars").textContent="⭐";$("#complete-continue").textContent=level===4?"Отримати сертифікат →":"Наступна локація →";updateMap();showScreen("complete-screen");beep(880,.2);}
  function afterComplete(){if(completed===5){showFinal();}else showScreen("map-screen");}
  function showFinal(){$("#final-score").textContent=score;$("#final-max").textContent=MAX;$("#final-variant").textContent=variant+1;showScreen("final-screen");}
  $("#start-btn").addEventListener("click",()=>{updateMap();showScreen("map-screen");});
  document.querySelectorAll(".location-node").forEach(n=>n.addEventListener("click",()=>{const i=Number(n.dataset.level);if(i<=completed)startLevel(i);}));
  $("#continue-btn").addEventListener("click",()=>{if(completed===5){showFinal();}else startLevel(completed);});
  $("#back-map").addEventListener("click",()=>{updateMap();showScreen("map-screen");});
  $("#check-btn").addEventListener("click",checkAnswer);$("#next-btn").addEventListener("click",nextTask);$("#hint-btn").addEventListener("click",showHint);
  $("#complete-continue").addEventListener("click",afterComplete);$("#complete-map").addEventListener("click",()=>{updateMap();showScreen("map-screen");});
  $("#restart-btn").addEventListener("click",()=>{score=0;completed=0;level=0;taskIndex=0;variant=Math.floor(Math.random()*VARIANTS);scored=new Set();updateMap();showScreen("intro-screen");});
  $("#print-btn").addEventListener("click",()=>window.print());
  $("#sound-toggle").addEventListener("click",()=>{soundOn=!soundOn;$("#sound-toggle").textContent=soundOn?"🔊 Звук: увімкнено":"🔊 Звук: вимкнено";$("#sound-toggle").setAttribute("aria-pressed",String(soundOn));beep(600,.08);});
  updateStats();
})();