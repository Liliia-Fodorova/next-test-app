'use client';
import { useState } from 'react';
import styles from './page.module.css';
import { quizQuestions } from './questions';

export default function QuizPage() {
  const topics = [
    "1. Елементарна математика", "2. Рівняння та нерівності", "3. Функції та їх графіки",
    "4. Планіметрія (Геометрія на площині)", "5. Стереометрія (Геометрія у просторі)",
    "6. Тригонометрія", "7. Похідна та її застосування", "8. Інтеграл та первісна",
    "9. Вектори та координати", "10. Елементи комбінаторики", "11. Теорія ймовірностей",
    "12. Математична статистика", "13. Прогресії (Арифметична та геометрична)",
    "14. Логарифми", "15. Показникові рівняння", "16. Комплексні числа", "17. Фінальний комплексний тест"
  ];

  const [selectedTopic, setSelectedTopic] = useState(topics[0]);
  const [questionsCount, setQuestionsCount] = useState(4); // Змінимо на 4, бо у нас поки 4 питання

  // Стани для процесу гри
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  // Отримуємо питання для обраної теми (якщо немає, беремо пустий масив)
  const currentQuestions = quizQuestions[selectedTopic] || [];

  const handleStart = () => {
    if (currentQuestions.length === 0) {
      alert("Для цієї теми ще немає запитань! Спробуйте '1. Елементарна математика'");
      return;
    }
    setIsQuizStarted(true);
    setIsQuizFinished(false);
    setCurrentQuestionIndex(0);
    setScore(0);
  };

  const handleAnswerClick = (optionIndex: number) => {
    // Перевіряємо чи відповідь правильна
    if (optionIndex === currentQuestions[currentQuestionIndex].correct) {
      setScore((prev) => prev + 1);
    }

    // Переходимо до наступного питання або завершуємо
    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < currentQuestions.length && nextQuestion < questionsCount) {
      setCurrentQuestionIndex(nextQuestion);
    } else {
      setIsQuizFinished(true);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        
        {/* 1. Верхня панель */}
        <div className={styles.topPanel}>
          <div className={styles.row}>
            <div className={styles.fieldGroup}>
              <span>Обери тему:</span>
              <select 
                className={styles.select}
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                disabled={isQuizStarted && !isQuizFinished}
              >
                {topics.map((topic, index) => (
                  <option key={index} value={topic}>{topic}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className={styles.row}>
            <div className={styles.fieldGroup}>
              <span>Пройти</span>
              <input 
                type="number" 
                value={questionsCount} 
                onChange={(e) => setQuestionsCount(Number(e.target.value))}
                className={styles.input}
                disabled={isQuizStarted && !isQuizFinished}
              />
              <span>задань</span>
            </div>

            <button className={styles.startBtn} onClick={handleStart}>
              {isQuizStarted && !isQuizFinished ? 'Заново' : 'Старт'}
            </button>
          </div>
        </div>

        {/* 2. Основна зона тесту */}
        <div className={styles.quizZone}>
          {!isQuizStarted && (
            <>
              <h2 className={styles.title}>Готові розпочати?</h2>
              <p className={styles.description}>Натисніть кнопку «Старт» вище, щоб запустити тест.</p>
            </>
          )}
    {isQuizStarted && !isQuizFinished && (
            <>
              <h2 className={styles.title}>Завдання №{currentQuestionIndex + 1}</h2>
              <p className={styles.description}>{currentQuestions[currentQuestionIndex].text}</p>
              
              <div className={styles.grid}>
                {currentQuestions[currentQuestionIndex].options.map((option, index) => (
                  <button 
                    key={index} 
                    className={styles.answerBtn}
                    onClick={() => handleAnswerClick(index)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}
          {isQuizFinished && (
            <>
              <h2 className={styles.title}>Тест завершено!</h2>
              <p className={styles.description}>
                Ваш результат: <strong>{score}</strong> з {Math.min(questionsCount, currentQuestions.length)} правильних відповідей.
              </p>
            </>
          )}
        </div>

        {/* 3. Статистика внизу */}
        <div className={styles.statsPanel}>
          <div className={`${styles.statRow} ${styles.statRowRightSpace}`}>
            <span>Правильних відповідей: <strong className={styles.highlight}>{score} з {isQuizStarted ? Math.min(questionsCount, currentQuestions.length) : 0}</strong></span>
            <span className={styles.greenText}>Краще ніж 80%</span>
          </div>
          <div className={`${styles.statRow} ${styles.statRowLine}`}>
            <span>Середній час відповіді: <strong className={styles.highlight}>5,6 с</strong></span>
            <span className={styles.greenText}>Краще ніж 70%</span>
          </div>
        </div>

      </div>
    </div>
  );
}