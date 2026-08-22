'use client';

import { useEffect, useState } from 'react';
import styles from './page.module.css';
import { quizQuestions } from './questions';
import 'katex/dist/katex.min.css';
// @ts-expect-error - KaTeX auto-render lacks built-in types
import renderMathInElement from 'katex/contrib/auto-render';

export default function QuizPage() {
  const topics = [
    "🔢 1. Елементарна математика", 
    "⚖️ 2. Рівняння та нерівності", 
    "📈 3. Функції та їх графіки",
    "📐 4. Планіметрія (Геометрія на площині)", 
    "📦 5. Стереометрія (Геометрія у просторі)",
    "📐 6. Тригонометрія", 
    "⚡️ 7. Похідна та її застосування", 
    "⌠ 8. Інтеграл та первісна",
    "↗️ 9. Вектори та координати", 
    "🔀 10. Елементи комбінаторики", 
    "🎲 11. Теорія ймовірностей",
    "📊 12. Математична статистика", 
    "🏃 13. Прогресії (Арифметична та геометрична)",
    "🪵 14. Логарифми", 
    "🔝 15. Показникові рівняння", 
    "ℹ️ 16. Комплексні числа", 
    "🏆 17. Фінальний комплексний тест"
  ];

  const [selectedTopic, setSelectedTopic] = useState(topics[0]);
  const [questionsCount, setQuestionsCount] = useState(10);

  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const [seconds, setSeconds] = useState(0);
  
  const [averageTime, setAverageTime] = useState<number>(0);

 
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [isShowingFeedback, setIsShowingFeedback] = useState(false);

  const [theme, setTheme] = useState<'light' | 'dark' | ''>('');

  useEffect(() => {
    const mainContainer = document.getElementById('quiz-main-container');
    if (mainContainer) {
      renderMathInElement(mainContainer, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
      });
    }
  }, [isQuizStarted, currentQuestionIndex, isQuizFinished, selectedTopic]);

  useEffect(() => {
  const timer = setTimeout(() => {
    const savedTheme = localStorage.getItem('app-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    } else {
      setTheme('light');
    }
  }, 0);

  return () => clearTimeout(timer);
}, []);


  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('app-theme', nextTheme);
  }

  const currentQuestions = quizQuestions[selectedTopic] || [];

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

      if (isQuizStarted && !isQuizFinished) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isQuizStarted, isQuizFinished]);
  

  const handleStart = () => {
    if (currentQuestions.length === 0) {
      alert("Для цієї теми ще немає запитань!");
      return;
    }
    setIsQuizStarted(true);
    setIsQuizFinished(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSeconds(0);
    setAverageTime(0);
    setSelectedAnswerIndex(null);
    setIsShowingFeedback(false);
  };

  const handleAnswerClick = (optionIndex: number) => {
    if (isShowingFeedback) return; 

    setSelectedAnswerIndex(optionIndex);
    setIsShowingFeedback(true);

    const isCorrect = optionIndex === currentQuestions[currentQuestionIndex].correct;
    let newScore = score;
    
    if (isCorrect) {
      newScore = score + 1;
      setScore(newScore);
    }

    
    setTimeout(() => {
      const nextQuestion = currentQuestionIndex + 1;
      const maxQuestions = Math.min(questionsCount, currentQuestions.length);

      if (nextQuestion < maxQuestions) {
        setCurrentQuestionIndex(nextQuestion);
        setSelectedAnswerIndex(null); 
        setIsShowingFeedback(false);
      } else {
        setIsQuizFinished(true);
        setIsShowingFeedback(false);
        const avg = seconds / maxQuestions;
        setAverageTime(Number(avg.toFixed(1)));
        
      }
    }, 1500); 
  };

  const totalQuestions = isQuizStarted ? Math.min(questionsCount, currentQuestions.length) : questionsCount;

  const liveAvergeTime = isQuizStarted && currentQuestionIndex > 0 ? Number((seconds / currentQuestionIndex).toFixed(1)) : seconds;
  const currentSuccessRate = currentQuestionIndex > 0 ? Math.round((score / currentQuestionIndex) * 100) : 100;
  const currentTimeDispay = isQuizFinished ? averageTime : liveAvergeTime;

  const containerClassName = `${styles.container} ${theme === 'dark' ? styles.darkTheme : styles.lightTheme}`;

  return (
     <div className={containerClassName} id="quiz-main-container">
      <div className={styles.headerBar}>
     <div className={styles.headerLeft}>
       <h1 className={styles.headerTitle}>ТРЕНАЖЕР</h1>
     </div>
  
      <div className={styles.headerRight}>
       <button className={styles.themeToggle} onClick={toggleTheme}>
          <span>{theme === 'light' ? '☀️' : '🌙'}</span>{' '}
            {theme === 'light' ? 'Світла' : 'Темна'}
          </button>
      </div>
     </div>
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
              <span>завдань</span>
            </div>

            <button className={styles.startBtn} onClick={handleStart}>
              {isQuizStarted && !isQuizFinished ? 'Знову' : 'Старт'}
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
              
              <div className={`${styles.grid} ${isShowingFeedback ? styles.disabledGrid : ''}`}>
                {currentQuestions[currentQuestionIndex].options.map((option, index) => {
                  const correctIndex = currentQuestions[currentQuestionIndex].correct;
                  
                  let buttonClass = styles.answerBtn;
                  if (isShowingFeedback) {
                    if (index === correctIndex) {
                      buttonClass = `${styles.answerBtn} ${styles.correctBtn}`; 
                    } else if (index === selectedAnswerIndex) {
                      buttonClass = `${styles.answerBtn} ${styles.wrongBtn}`; 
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
          <span>Правильних відповідей: <strong className={styles.highlight}>{score} з {isQuizStarted ? currentQuestionIndex : 0}</strong></span>
          <span className={styles.greenText}>
            { currentSuccessRate >= 80 ? 'Краще ніж 80%' : currentSuccessRate >= 50 ? 'Краще ніж 50%' : 'Краще ніж 30%'}</span>
          
          <span>Середній час відповіді: <strong className={styles.highlight}>{currentTimeDispay} с</strong></span>
          <span className={styles.greenText}>
            { currentTimeDispay >= 5 ? 'Краще ніж 80%' : currentTimeDispay<= 10 ? 'Краще ніж 70%' : 'Краще ніж 50%'}</span>
        </div>

      </div>
    </div>
  );
}