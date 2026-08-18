export interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number; // Індекс правильної відповіді (0, 1, 2 або 3)
}

export const quizQuestions: Record<string, Question[]> = {
  "1. Елементарна математика": [
    {
      id: 1,
      text: "Обчисліть: 2 + 2 * 2",
      options: ["4", "6", "8", "5"],
      correct: 1 // Правильна відповідь "6" (індекс 1)
    },
    {
      id: 2,
      text: "Знайдіть 20% від числа 50.",
      options: ["5", "10", "15", "20"],
      correct: 1 // Правильна відповідь "10"
    },
    {
      id: 3,
      text: "Яке число є найменшим простим числом?",
      options: ["0", "1", "2", "3"],
      correct: 2 // Правильна відповідь "2"
    },
    {
      id: 4,
      text: "Спростіть вираз: (x^5) / (x^2)",
      options: ["x^3", "x^7", "x^2.5", "3x"],
      correct: 0 // Правильна відповідь "x^3"
    }
  ]
};