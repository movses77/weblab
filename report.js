// Исходный массив данных
const grades = [
  { name: "Макар", score: 85 },
  { name: "Денис", score: 92 },
  { name: "Анна", score: 78 },
  { name: "Даша", score: 88 },
  { name: "Студент_X", score: 45 }
];

// Реализация функций участниками команды
function calculateAverage(data) {
  if (data.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += data[i].score;
  }
  return sum / data.length;
}

function findTopStudent(data) {
  if (data.length === 0) return null;
  let topStudent = data[0];
  for (let i = 1; i < data.length; i++) {
    if (data[i].score > topStudent.score) {
      topStudent = data[i];
    }
  }
  return topStudent.name;
}

function filterFailed(data, passScore) {
  let failedNames = [];
  for (let i = 0; i < data.length; i++) {
    if (data[i].score < passScore) {
      failedNames.push(data[i].name);
    }
  }
  return failedNames;
}

function addLetterGrade(data) {
  return data.map(student => {
    let letter = "";
    if (student.score >= 90) {
      letter = "A";
    } else if (student.score >= 75) {
      letter = "B";
    } else {
      letter = "C";
    }
    return { ...student, letter: letter };
  });
}

// Демонстрация работы программы (Вывод в консоль)
console.log("=== АНАЛИЗ УСПЕВАЕМОСТИ ГРУППЫ ===");
console.log("Средний балл группы:", calculateAverage(grades));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Список должников (кто не сдал):", filterFailed(grades, 60));
console.log("Итоговый массив с буквенными оценками:", JSON.stringify(addLetterGrade(grades), null, 2));
