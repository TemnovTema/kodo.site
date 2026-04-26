/**
 * Полноценные упражнения для всех стартовых задач форматов «код».
 * Ключ — id задачи из STARTER_TASKS.
 */

export type CodingExerciseMode = "fix" | "complete" | "implement";

export type CodingExerciseContent = {
  mode: CodingExerciseMode;
  missionEyebrow: string;
  missionLine: string;
  fileName: string;
  initialCode: string;
  insight: string;
};

const exercises: Record<string, CodingExerciseContent> = {
  "fix-parity": {
    mode: "fix",
    missionEyebrow: "Ошибка в логике",
    missionLine:
      "Код уже есть, но неверно определяет чётность. Найдите и исправьте условие так, чтобы чётные давали true.",
    fileName: "parity.js",
    initialCode: `function isEven(n) {
  return n % 2 === 1;
}

export { isEven };
`,
    insight: "При делении на 2 чётные числа дают остаток 0, а не 1.",
  },
  "fix-array-sum": {
    mode: "fix",
    missionEyebrow: "Ошибка в логике",
    missionLine:
      "Сумма должна складывать все элементы массива. Сейчас результат смещён — найдите ошибку в инициализации или цикле.",
    fileName: "sum.js",
    initialCode: `function sum(nums) {
  let total = 1;
  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }
  return total;
}

export { sum };
`,
    insight: "Пустая сумма начинается с 0, а не с 1.",
  },
  "fix-max-search": {
    mode: "fix",
    missionEyebrow: "Ошибка в логике",
    missionLine:
      "Функция должна возвращать наибольшее число в массиве. Сейчас выбирается не тот элемент — исправьте сравнение.",
    fileName: "arrayMax.js",
    initialCode: `function arrayMax(nums) {
  let m = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < m) m = nums[i];
  }
  return m;
}

export { arrayMax };
`,
    insight: "Для максимума нужно обновлять m, когда текущий элемент больше m, а не меньше.",
  },
  "fix-positive-count": {
    mode: "fix",
    missionEyebrow: "Ошибка в логике",
    missionLine:
      "Нужно считать только строго положительные числа. Сейчас в счёт попадают лишние значения — поправьте условие.",
    fileName: "countPositive.js",
    initialCode: `function countPositive(nums) {
  let c = 0;
  for (const n of nums) {
    if (n >= 0) c++;
  }
  return c;
}

export { countPositive };
`,
    insight: "Ноль не является положительным числом: условие должно быть строго n > 0.",
  },
  "complete-max": {
    mode: "complete",
    missionEyebrow: "Недописанное решение",
    missionLine:
      "Функция объявлена, но возврат не завершён — допишите логику, чтобы возвращалось большее из двух чисел.",
    fileName: "math.js",
    initialCode: `function max(a, b) {
  // верните большее из a и b
  return null;
}

export { max };
`,
    insight: "Достаточно сравнить a и b и вернуть максимум (или тернарный оператор).",
  },
  "complete-loop": {
    mode: "complete",
    missionEyebrow: "Недописанное решение",
    missionLine: "Цикл обхода уже задан — допишите тело, чтобы в консоль выводились числа от 1 до 5.",
    fileName: "printRange.js",
    initialCode: `for (let i = 1; i <= 5; i++) {
  // выведите i
}

`,
    insight: "Используйте console.log(i) внутри цикла.",
  },
  "complete-empty-string": {
    mode: "complete",
    missionEyebrow: "Недописанное решение",
    missionLine:
      "Функция должна вернуть true для пустой строки и false иначе. Сейчас возврат не реализован — допишите условие.",
    fileName: "strings.js",
    initialCode: `function isEmpty(s) {
  // верните true, если строка пустая
  return null;
}

export { isEmpty };
`,
    insight: "Пустая строка имеет длину 0: например s.length === 0.",
  },
  "complete-sum-to-n": {
    mode: "complete",
    missionEyebrow: "Недописанное решение",
    missionLine: "Нужно вернуть сумму целых чисел от 1 до n включительно. Заготовка цикла и возврата — ниже.",
    fileName: "sumToN.js",
    initialCode: `function sumToN(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    // добавьте i к sum
  }
  return sum;
}

export { sumToN };
`,
    insight: "На каждой итерации увеличивайте sum на i.",
  },
  "impl-palindrome": {
    mode: "implement",
    missionEyebrow: "Реализация с нуля",
    missionLine:
      "Дана только сигнатура и комментарий — реализуйте проверку: строка читается одинаково слева направо и справа налево.",
    fileName: "palindrome.js",
    initialCode: `function isPalindrome(s) {
  // верните true, если палиндром; иначе false
}

export { isPalindrome };
`,
    insight: "Часто сравнивают нормализованную строку с её перевёрнутой копией или используют два указателя.",
  },
  "impl-vowels": {
    mode: "implement",
    missionEyebrow: "Реализация с нуля",
    missionLine:
      "Реализуйте подсчёт гласных букв в строке (латиница a,e,i,o,u в любом регистре). Только сигнатура — тело пустое.",
    fileName: "vowels.js",
    initialCode: `function countVowels(s) {
  // верните число гласных
}

export { countVowels };
`,
    insight: "Пройдите по символам строки и проверьте принадлежность к набору гласных.",
  },
  "impl-min-array": {
    mode: "implement",
    missionEyebrow: "Реализация с нуля",
    missionLine: "Найдите минимальное число в непустом массиве чисел. Реализуйте функцию с нуля.",
    fileName: "minArray.js",
    initialCode: `function minInArray(nums) {
  // верните минимальный элемент
}

export { minInArray };
`,
    insight: "Инициализируйте минимум первым элементом и обновляйте при обходе, если встретили меньшее значение.",
  },
  "impl-reverse-string": {
    mode: "implement",
    missionEyebrow: "Реализация с нуля",
    missionLine: "Верните строку в обратном порядке символов. Только объявление — допишите реализацию.",
    fileName: "reverse.js",
    initialCode: `function reverseString(s) {
  // верните перевёрнутую строку
}

export { reverseString };
`,
    insight: "Можно собрать символы с конца к началу или использовать стандартные приёмы разворота.",
  },
};

export function getCodingExercise(taskId: string): CodingExerciseContent | undefined {
  return exercises[taskId];
}
