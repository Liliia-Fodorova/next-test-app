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
  const [questionsCount, setQuestionsCount] = useState(4);

  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const [startTime, setStartTime] = useState<number | null>(null);
  const [averageTime, setAverageTime] = useState<number>(0);

  // --- Новые состояния для подсветки ---
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [isShowingFeedback, setIsShowingFeedback] = useState(false);

  const currentQuestions = quizQuestions[selectedTopic] || [];

  const handleStart = () => {
    if (currentQuestions.length === 0) {
      alert("Для цієї теми ще немає запитань!");
      return;
    }
    setIsQuizStarted(true);
    setIsQuizFinished(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setStartTime(Date.now());
    setAverageTime(0);
    setSelectedAnswerIndex(null);
    setIsShowingFeedback(false);
  };

  const handleAnswerClick = (optionIndex: number) => {
    if (isShowingFeedback) return; // Защита от повторных кликов во время анимации

    setSelectedAnswerIndex(optionIndex);
    setIsShowingFeedback(true);

    const isCorrect = optionIndex === currentQuestions[currentQuestionIndex].correct;
    
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    // Ждем 1.5 секунды, чтобы пользователь увидел подсветку, и переключаем вопрос
    setTimeout(() => {
      const nextQuestion = currentQuestionIndex + 1;
      const maxQuestions = Math.min(questionsCount, currentQuestions.length);

      if (nextQuestion < maxQuestions) {
        setCurrentQuestionIndex(nextQuestion);
        setSelectedAnswerIndex(null); // Сбрасываем выбранный ответ для нового вопроса
        setIsShowingFeedback(false);
      } else {
        setIsQuizFinished(true);
        setIsShowingFeedback(false);
        if (startTime) {
          const totalTimeSeconds = (Date.now() - startTime) / 1000;
          const avg = totalTimeSeconds / maxQuestions;
          setAverageTime(Number(avg.toFixed(1)));
        }
      }
    }, 1500); 
  };

  const totalQuestions = isQuizStarted ? Math.min(questionsCount, currentQuestions.length) : questionsCount;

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

        {/* 2. Основна зона */}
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
              
              {/* Если показываем фидбек, добавляем класс отключения кликов */}
              <div className={`${styles.grid} ${isShowingFeedback ? styles.disabledGrid : ''}`}>
                {currentQuestions[currentQuestionIndex].options.map((option, index) => {
                  const correctIndex = currentQuestions[currentQuestionIndex].correct;
                  
                  // Логика подбора класса для подсветки кнопки
                  let buttonClass = styles.answerBtn;
                  if (isShowingFeedback) {
                    if (index === correctIndex) {
                      buttonClass = `${styles.answerBtn} ${styles.correctBtn}`; // Всегда подсвечиваем правильный зеленым
                    } else if (index === selectedAnswerIndex) {
                      buttonClass = `${styles.answerBtn} ${styles.wrongBtn}`; // Если нажали неверный — красим в красный
                    }
                  }

                  return (
                    <button 
                      key={index} 
                      className={buttonClass}
                      onClick={() => handleAnswerClick(index)}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {isQuizFinished && (
            <>
              <h2 className={styles.title}>Тест завершено!</h2>
              <p className={styles.description}>
                Ваш результат: <strong>{score}</strong> з {totalQuestions} правильних відповідей.
              </p>
            </>
          )}
        </div>

        {/* 3. Статистика */}
        <div className={styles.statsPanel}>
          <span>Правильних відповідей: <strong className={styles.highlight}>{score} з {totalQuestions}</strong></span>
          <span className={styles.greenText}>Краще ніж 80%</span>
          
          <span>Середній час відповіді: <strong className={styles.highlight}>{averageTime > 0 ? averageTime : '5,6'} с</strong></span>
          <span className={styles.greenText}>Краще ніж 70%</span>
        </div>

      </div>
    </div>
  );
}