const questions = [
  {
    question: "JavaScript nima?",
    options: [
      "Brauzerda ishlaydigan dasturlash tili",
      "Ma’lumotlar bazasini boshqarish tizimi",
      "Fayllarni siqish dasturi",
      "Grafik dizayn dasturi",
    ],
    answer: 0,
  },
  {
    question: "HTMLda sarlavha yaratish uchun qaysi teg ishlatiladi?",
    options: ["<div>", "<title>", "<h1>", "<p>"],
    answer: 2,
  },
  {
    question: "JavaScriptda o'zgaruvchi nima?",
    options: [
      "Fayllarni siqish dasturi",
      "Brauzer oynasi",
      "HTML tegi",
      "Ma'lumotni saqlash uchun nomlangan konteyner",
    ],
    answer: 3,
  },
  {
    question:
      "JavaScriptda o'zgaruvchilarni e'lon qilish uchun qaysi kalit so'zlar mavjud?",
    options: [
      "int, float, double",
      "define, declare, set",
      "var, let, const",
      "create, new, make",
    ],
    answer: 2,
  },

  {
    question: "JavaScriptda ma'lumit turlari nechta asosiy toifaga bo'linadi ?",
    options: ["3 ta", "7 ta", "2 ta", "8 ta"],
    answer: 2,
  },

  {
    question: "JavaScriptda primitive ma'lumot turlari nechta va qaysilar?",
    options: [
      "5 ta: Number, String, Boolean, Undefined, Null",
      "7 ta: Number, BigInt, String, Boolean, Undefined, Null, Symbol",
      "8 ta: Number, BigInt, String, Boolean, Undefined, Null, Symbol, Object",
      "Cheksiz",
    ],
    answer: 1,
  },

  {
    question: "JavaScriptda reference ma'lumot turlari qaysilar?",
    options: [
      "Object, Array, Function va boshqa obyektlar",
      "Number, String, Boolean",
      "Undefined, Null, Symbol",
      "Faqat String va Number",
    ],
    answer: 0,
  },

  {
    question:
      "JavaScriptda primitive va reference turlar o'rtasidagi asosiy farq nimada?",
    options: [
      "Primitive turlar qiymatni to'g'ridan-to'g'ri saqlaydi, reference turlar esa xotira manzilini",
      "Primitive turlar faqat sonlar bilan ishlaydi, reference turlar esa matn bilan",
      "Primitive turlar faqat brauzerda ishlaydi, reference turlar esa serverda",
      "Primitive turlar faqat const bilan e'lon qilinadi, reference turlar esa let bilan",
    ],
    answer: 0,
  },

  {
    question: "ECMAScript nima?",
    options: [
      "Ma'lumotlar bazasi boshqaruv tizimi",
      "Grafik dizayn dasturi",
      "JavaScriptning rasmiy standarti",
      "Brauzer kengaytmasi",
    ],
    answer: 2,
  },

  {
    question: "JavaScriptda alert() funksiyasining vazifasi nima?",
    options: [
      "Ma'lumotlar bazasini boshqaradi",
      "Brauzer oynasini yopadi",
      "HTML teglari yaratadi",
      "Foydalanuvchiga xabar ko'rsatish uchun dialog oynasi chiqaradi",
    ],
    answer: 3,
  },

  {
    question:
      "JavaScriptda slice() va splice() metodlari o'rtasidagi asosiy farq nimada?",
    options: [
      "slice() yangi massiv yaratadi va asl massivni o'zgartirmaydi, splice() esa asl massivni o'zgartiradi",
      "slice() faqat sonlar bilan ishlaydi, splice() esa matn bilan",
      "slice() faqat brauzerda ishlaydi, splice() esa serverda",
      "slice() faqat const bilan ishlaydi, splice() esa let bilan",
    ],
    answer: 0,
  },

  {
    question:
      '\tlet str = "Olma, Banan, Anjir";\n\tlet fruits = str.split(", ");\n\tconsole.log(fruits)\nEkranga nima chiqadi ?',
    options: [
      "[Olma, Banan, Anjir]",
      '["Olma", "Banan", "Anjir"]',
      "[olma, banan, anjir]",
      "{olma, banan, anjir}",
    ],
    answer: 1,
  },
  {
    question: "JavaScriptda obyekt nima?",
    options: [
      "Faqat sonlarni saqlovchi massiv",
      "Malumotlarni saqlash va boshqarish uchun mo'ljallangan murakkab malumot tuzilmasi",
      "Kalit-qiymat juftliklaridan iborat ma'lumot tuzilmasi",
      "2 va 3",
    ],
    answer: 3,
  },

  {
    question: "JavaScriptda obyekt ichida funksiya e'lon qilish nima deyiladi?",
    options: ["Property", "Method", "Constructor", "Prototype"],
    answer: 1,
  },

  {
    question: "JavaScriptda Object.keys() metodi nima vazifani bajaradi?",
    options: [
      "Obyektning barcha qiymatlarini massiv ko'rinishida qaytaradi",
      "Obyektni stringga aylantiradi",
      "Obyektning barcha kalitlarini massiv ko'rinishida qaytaradi",
      "Obyektni nusxalaydi",
    ],
    answer: 2,
  },

  {
    question: "JavaScriptda Object.values() metodi nima vazifani bajaradi?",
    options: [
      "Obyektning barcha kalitlarini massiv ko'rinishida qaytaradi",
      "Obyektning barcha qiymatlarini massiv ko'rinishida qaytaradi",
      "Obyektni stringga aylantiradi",
      "Obyektni nusxalaydi",
    ],
    answer: 1,
  },

  {
    question: "JavaScriptda nested object nima?",
    options: [
      "Faqat massiv ichida obyekt joylashgan tuzilma",
      "Obyektni stringga aylantirish usuli",
      "Obyektni nusxalash metodi",
      "Obyekt ichida boshqa obyekt joylashgan tuzilma",
    ],
    answer: 3,
  },

  {
    question: "JavaScriptda this kalit so'zi nimani bildiradi?",
    options: [
      "Joriy kontekstni, ya'ni obyekt yoki funksiya ichidagi muhitni",
      "Faqat global window obyektini",
      "Faqat class ichidagi obyektni",
      "Faqat arrow function ichidagi qiymatni",
    ],
    answer: 0,
  },

  {
    question: "JavaScriptda constructor function nima?",
    options: [
      "Faqat massivlarni nusxalash uchun funksiya",
      "Yangi obyekt yaratish uchun ishlatiladigan funksiya",
      "Brauzer oynasini yopuvchi funksiya",
      "Yangi funksiyalar yaratish uchun ishlatiladigan funksiya",
    ],
    answer: 1,
  },

  {
    question: "JavaScriptda prototype nima vazifani bajaradi?",
    options: [
      "Obyektlar uchun meros olish mexanizmini ta'minlaydi",
      "Faqat massivlarni nusxalash uchun ishlatiladi",
      "Funsiyalarni prototype ko'rsatadi",
      "JavaScriptda bunday vazifa yo'q",
    ],
    answer: 0,
  },

  {
    question: "JavaScriptda Object.freeze() metodi nima vazifani bajaradi?",
    options: [
      "Obyektni stringga aylantiradi",
      "Obyektni nusxalaydi",
      "Obyektni bo'shatadi",
      "Obyektni o'zgartirib bo'lmaydigan qiladi",
    ],
    answer: 3,
  },

  {
    question: "JavaScriptda Object.seal() metodi nima vazifani bajaradi?",
    options: [
      "Obyektga yangi property qo'shish va o'chirishni taqiqlaydi, lekin qiymatini o'zgartirish mumkin",
      "Obyektni o'zgartirib bo'lmaydigan qiladi",
      "Obyektni stringga aylantiradi",
      "Obyektni nusxalaydi",
    ],
    answer: 0,
  },

  {
    question: "JavaScriptda property descriptor turlari qaysilar?",
    options: [
      "Primitive property va Object property",
      "Static property va Dynamic property",
      "Data property va Accessor property",
      "Global property va Local property",
    ],
    answer: 2,
  },

  {
    question:
      "Data property descriptor strukturasi qaysi atributlardan iborat?",
    options: [
      "value, writable, enumerable, configurable",
      "get, set, enumerable, configurable",
      "length, prototype, constructor",
      "name, age, job",
    ],
    answer: 0,
  },

  {
    question:
      "Accessor property descriptor strukturasi qaysi atributlardan iborat?",
    options: [
      "get, set, enumerable, configurable",
      "value, writable, enumerable, configurable",
      "length, prototype, constructor",
      "name, age, job",
    ],
    answer: 0,
  },

  {
    question: "JavaScriptda OOP(Obyektga Yunaltirilgan Dasturlash) nima?",
    options: [
      "Faqat massivlar bilan ishlash uslubi",
      "Brauzer oynasini yopuvchi metod",
      "Obyektlar va klasslar orqali kodni tashkil etuvchi dasturlash uslubi",
      "Matnlarni birlashtirish uslubi",
    ],
    answer: 2,
  },

  {
    question: "JavaScriptda class nima?",
    options: [
      "Faqat massivlarni nusxalash uchun funksiya",
      "Cssda class uchun ishlatiladi",
      "Htmlda nom berish funksiyasi",
      "Obyekt yaratish uchun shablon",
    ],
    answer: 3,
  },

  {
    question: "JavaScriptda class yaratishda qaysi kalit so'zlar ishlatiladi?",
    options: [
      "class, constructor",
      "function, var, let, const",
      "if, else, switch, case",
      "import, export, default",
    ],
    answer: 0,
  },

  {
    question: "JavaScriptda scope nima?",
    options: [
      "Faqat massivlarni nusxalash usuli",
      "funtion yaratish uchun ishlatiladigan belgi",
      "O‘zgaruvchilarni qayerda ko‘rish va ishlatishni belgilovchi kontekst",
      "Matnlarni birlashtirish uslubi",
    ],
    answer: 2,
  },

  {
    question: "JavaScriptda scope turlari qaysilar?",
    options: [
      "Local, Static, Dynamic",
      "Global, Function, Block, Module",
      "Private, Public, Protected",
      "Loop, Condition, Switch",
    ],
    answer: 1,
  },
  {
    question: "JavaScriptda Temporal Dead Zone (TDZ) nima?",
    options: [
      "let va const o‘zgaruvchilarni elon qilingan o'zgaruvchilar e'lon qilmasdan oldin chaqirilsa ,ReferenceError qaytaradigan hudud",
      "Obyektlarni muzlatish jarayoni",
      "Scope zanjirini yaratish jarayoni",
      "Prototype orqali metod qo‘shish jarayoni",
    ],
    answer: 0,
  },

  {
    question: "Global va Local scope farqi nima?",
    options: [
      "Global scope faqat massivlar uchun ishlatiladi, Local scope obyektlar uchun",
      "Global scope faqat brauzerda ishlaydi, Local scope faqat Node.js’da",
      "Global scope butun kod bo‘ylab ko‘rinadi, Local scope faqat funksiya yoki blok ichida ko‘rinadi",
      "Global scope va Local scope o‘rtasida farq yo‘q",
    ],
    answer: 2,
  },

  {
    question: "JavaScriptda massiv nima?",
    options: [
      "Bir xil turdagi ko'plab ma'lumotlarni saqlash uchun mo'ljallangan ma'lumotlar tuzilmasi",
      "Faqat sonlarni saqlovchi o‘zgaruvchi",
      "Malumotlarni qabul qiluvchi va saralovchi funksiya",
      "Malumotlar jadvali",
    ],
    answer: 0,
  },

  {
    question: ".push() metodi vazifasi nima?",
    options: [
      "Massivning boshidan elementni olib tashlaydi",
      "Massivning oxiriga element qo‘shadi",
      "Massivni tartiblaydi",
      "Massivni stringga aylantiradi",
    ],
    answer: 1,
  },

  {
    question: "JavaScriptda nested array nima?",
    options: [
      "Faqat stringlarni saqlovchi massiv",
      "Brauzer oynasini yopuvchi metod",
      "Massiv ichida boshqa massivlar saqlangan tuzilma",
      "Massivlarni birlashritish",
    ],
    answer: 2,
  },

  {
    question: "JavaScriptda funksiya nima?",
    options: [
      "JavaScriptda muayyan vazifani bajaradigan va qayta ishlatiladigan kod bloki",
      "Faqat massivlarni nusxalash usuli",
      "Brauzer oynasini yopuvchi metod",
      "Matnlarni birlashtirish uslubi",
    ],
    answer: 0,
  },

  {
    question: "JavaScriptda funksiya turlari qaysilar?",
    options: [
      "Function Declaration, Function Expression, Arrow Function, Anonymous Function, Constructor Function",
      "Global, Local, Block, Module",
      "Private, Public, Protected",
      "Loop, Condition, Switch",
    ],
    answer: 0,
  },

  {
    question: "Callback funksiya nima?",
    options: [
      "Faqat massivlarni nusxalash usuli",
      "Brauzer oynasini yopuvchi metod",
      "Boshqa funksiyaga argument sifatida berilib, keyinchalik chaqiriladigan funksiya",
      "Qayta chaqiriladigan funksiya",
    ],
    answer: 2,
  },

  {
    question: "HTML nima?",
    options: [
      "Faqat matnlarni birlashtirish uslubi",
      "Brauzer tili",
      "Veb-sahifalarni yaratish uchun belgilash tili",
      "JavaScriptning bir qismi",
    ],
    answer: 2,
  },

  {
    question: "HTMLda <canvas> elementi asosan nima uchun ishlatiladi?",
    options: [
      "Matnni formatlash uchun",
      "Grafik va animatsiyalarni chizish uchun",
      "Audio fayllarni ijro etish uchun",
      "Formalarni yuborish uchun",
    ],
    answer: 1,
  },
  {
    question:
      "HTMLda <section> va <div> elementlari orasidagi asosiy farq nima?",
    options: [
      "Ikkalasi ham bir xil ishlatiladi",
      "div faqat matn uchun, section esa rasm uchun",
      "section faqat CSS bilan ishlaydi",
      "section semantik bo‘lib, div umumiy konteyner",
    ],
    answer: 3,
  },
  {
    question: "CSSda 'position: absolute' qachon ishlatiladi?",
    options: [
      "Elementni eng yaqin position berilgan konteynerga nisbatan joylashtirish uchun",
      "Elementni sahifada doimiy joyda saqlash uchun",
      "Elementni faqat yuqoriga surish uchun",
      "Elementni faqat pastga joylashtirish uchun",
    ],
    answer: 0,
  },
  {
    question: "CSSda 'flexbox'ning asosiy afzalligi nimada?",
    options: [
      "Matn rangini o‘zgartirish",
      "Faqat rasmni kattalashtirish",
      "Elementlarni responsiv va moslashuvchan joylashtirish",
      "Elementlarni faqat vertikal joylashtirish",
    ],
    answer: 2,
  },

  {
    question:
      "Quyidagi kod natijasi nima bo‘ladi?\n\nfunction sum(arr) {\n  return arr.reduce((a, b) => a + b, 0);\n}\nconsole.log(sum([2, 4, 6]));",
    options: ["24", "12", "NaN", "undefined"],
    answer: 1,
  },
  {
    question:
      "Quyidagi kodda qanday qiymat chiqadi?\n\nfunction reverseStr(str) {\n  return str.split('').reverse().join('');\n}\nconsole.log(reverseStr('abc'));",
    options: ["cba", "abc", "error", "undefined"],
    answer: 0,
  },
  {
    question:
      "Quyidagi kod natijasi nima?\n\nfunction factorial(n) {\n  if (n === 0) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(4));",
    options: ["24", "16", "4", "error"],
    answer: 0,
  },
  {
    question:
      "Quyidagi kodda qanday qiymat chiqadi?\n\nfunction findMax(arr) {\n  return Math.max(...arr);\n}\nconsole.log(findMax([3, 7, 2]));",
    options: ["2", "7", "3", "undefined"],
    answer: 1,
  },

  {
    question:
      "Quyidagi kod natijasi nima bo‘ladi?\n\nconst user = {name: 'Ali', age: 20};\nconsole.log(Object.keys(user));",
    options: ["['Ali', 20]", "['name', 'age']", "['user']", "error"],
    answer: 1,
  },
  {
    question:
      "Quyidagi kodda qanday qiymat chiqadi?\n\nconst arr = [1, 2, 3, 4];\nconsole.log(arr.filter(x => x % 2 === 0));",
    options: ["[1, 3]", "[2, 4]", "[1, 2, 3, 4]", "error"],
    answer: 1,
  },
  {
    question:
      "Quyidagi kod natijasi nima?\n\nconst obj = {a: 1, b: 2};\nobj.c = 3;\nconsole.log(Object.values(obj));",
    options: ["[a, b, c]", "[1, 2, 3]", "[obj]", "error"],
    answer: 1,
  },

];

const quizDiv = document.getElementById("quiz");

questions.forEach((q, index) => {
  const questionElem = document.createElement("div");
  questionElem.className = "question";
  questionElem.innerText = `${index + 1}. ${q.question}`;

  const optionsDiv = document.createElement("div");
  optionsDiv.className = "options";

  q.options.forEach((opt, i) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = `question${index}`;
    input.value = i;
    label.appendChild(input);
    label.appendChild(document.createTextNode(opt));
    optionsDiv.appendChild(label);
    optionsDiv.appendChild(document.createElement("br"));
  });

  questionElem.appendChild(optionsDiv);
  quizDiv.appendChild(questionElem);
});

function finishQuiz() {
  let score = 0;

  questions.forEach((q, index) => {
    const selected = document.querySelector(
      `input[name="question${index}"]:checked`
    );
    if (selected && parseInt(selected.value) === q.answer) {
      score++;
    }
  });

  document.getElementById(
    "result"
  ).innerText = `Natija: ${score} / ${questions.length}`;
}
