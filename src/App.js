// src/App.js
import React, { useState, useEffect } from "react";
import { questionData } from "./data/questionsData";
import ProgressStats from "./components/ProgressStats";
import PreviewMode from "./components/PreviewMode";

// ----------------------------
// NORMALIZE QUESTIONS
// Supports BOTH:
// correctAnswer: "single"
// correctAnswers: ["multi1", "multi2"]
// ----------------------------
const normalizeQuestions = (questions) =>
  questions.map((q) => {
    let normalizedAnswers = [];

    // MULTIPLE ANSWERS
    if (
      q.correctAnswers &&
      Array.isArray(q.correctAnswers)
    ) {
      normalizedAnswers = q.correctAnswers;
    }

    // SINGLE ANSWER
    else if (q.correctAnswer) {
      normalizedAnswers = [q.correctAnswer];
    }

    return {
      ...q,
      correctAnswers: normalizedAnswers,
    };
  });

const App = () => {
  // ----------------------------
  // CATEGORY STATE
  // ----------------------------
  const categories = Object.keys(questionData);

  const [selectedCategory, setSelectedCategory] =
    useState(categories[0]);

  const [wrongQuestions, setWrongQuestions] = useState(
    () =>
      normalizeQuestions(
        questionData[categories[0]]
      )
  );

  const [mastery, setMastery] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);

  const [selectedAnswer, setSelectedAnswer] =
    useState(null);

  const [feedback, setFeedback] = useState(null);
  const [questionNumberInput, setQuestionNumberInput] = useState("");
  const [showCelebration, setShowCelebration] = useState(false);

  const currentQuestion =
    wrongQuestions[currentIndex];

  // ----------------------------
  // RESET UI ON NAVIGATION
  // ----------------------------
  useEffect(() => {
    setSelectedAnswer(null);
    setFeedback(null);
    setQuestionNumberInput("");
    setShowCelebration(false);
  }, [currentIndex, selectedCategory]);

  // ----------------------------
  // CHECK IF ALL QUESTIONS ARE MASTERED
  // ----------------------------
  useEffect(() => {
    const allMastered = wrongQuestions.length > 0 && 
      wrongQuestions.every(q => mastery[q.id]?.correct >= 3);
    
    if (allMastered && !showCelebration) {
      setShowCelebration(true);
      // Auto-hide celebration after 5 seconds
      setTimeout(() => {
        setShowCelebration(false);
      }, 5000);
    }
  }, [mastery, wrongQuestions, showCelebration]);

  // ----------------------------
  // CHANGE CATEGORY
  // ----------------------------
  const handleCategoryChange = (key) => {
    setSelectedCategory(key);

    setWrongQuestions(
      normalizeQuestions(questionData[key])
    );

    setCurrentIndex(0);

    setMastery({});

    setSelectedAnswer(null);
    setFeedback(null);
    setQuestionNumberInput("");
    setShowCelebration(false);
  };

  // ----------------------------
  // ANSWER HANDLER
  // ----------------------------
  const handleAnswerSelect = (option) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);

    // SUPPORTS MULTIPLE ANSWERS
    const isCorrect =
      currentQuestion.correctAnswers?.some(
        (ans) =>
          ans.trim().toLowerCase() ===
          option.trim().toLowerCase()
      );

    const current =
      mastery[currentQuestion.id] || {
        correct: 0,
        wrong: 0,
      };

    setMastery({
      ...mastery,
      [currentQuestion.id]: {
        correct: isCorrect
          ? current.correct + 1
          : current.correct,

        wrong: !isCorrect
          ? current.wrong + 1
          : current.wrong,
      },
    });

    setFeedback(
      isCorrect
        ? "Correct!"
        : "Wrong! Correct Answers: " +
            currentQuestion.correctAnswers.join(
              " AND "
            )
    );
  };

  // ----------------------------
  // NAVIGATION
  // ----------------------------
  const goNext = () => {
    setCurrentIndex((p) =>
      p + 1 >= wrongQuestions.length
        ? 0
        : p + 1
    );
  };

  const goPrev = () => {
    setCurrentIndex((p) =>
      p - 1 < 0
        ? wrongQuestions.length - 1
        : p - 1
    );
  };

  // Navigate to specific question by number
  const handleQuestionNumberSubmit = (e) => {
    e.preventDefault();
    const questionNum = parseInt(questionNumberInput);
    
    if (!isNaN(questionNum) && questionNum >= 1 && questionNum <= wrongQuestions.length) {
      setCurrentIndex(questionNum - 1); // Convert to 0-based index
      setQuestionNumberInput("");
    }
  };

  // ----------------------------
  // MASTERY LEVEL
  // ----------------------------
  const getGreenIntensity = (id) => {
    const d = mastery[id];

    if (!d) return "bg-green-100/20";

    const score =
      d.correct * 2 - d.wrong;

    if (score <= 0)
      return "bg-green-100/20";

    if (score === 1)
      return "bg-green-300/30";

    if (score === 2)
      return "bg-green-500/40";

    return "bg-green-700/50";
  };

  const masteredCount =
    Object.values(mastery).filter(
      (q) => q.correct >= 3
    ).length;

  if (!currentQuestion) return null;

  return (
    <div className="min-h-screen bg-slate-900 py-6 px-4 relative">
      {/* CONGRATULATIONS CELEBRATION ANIMATION */}
      {showCelebration && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fadeIn"></div>
          
          {/* Confetti elements */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 rounded-full animate-confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  backgroundColor: `hsl(${Math.random() * 360}, 70%, 50%)`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>
          
          {/* Main celebration card */}
          <div className="relative bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl p-8 max-w-md mx-4 text-center shadow-2xl animate-bounceIn">
            <div className="text-6xl mb-4 animate-pulse">🎉</div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Congratulations! 🎊
            </h2>
            <p className="text-emerald-100 text-lg mb-4">
              You've mastered all questions!
            </p>
            <div className="flex justify-center gap-2 mb-4">
              <span className="text-2xl">⭐</span>
              <span className="text-2xl">🏆</span>
              <span className="text-2xl">⭐</span>
            </div>
            <p className="text-white/90 text-sm">
              Great job! You're now ready for the Security+ exam!
            </p>
            <button
              onClick={() => handleCategoryChange(selectedCategory)}
              className="mt-6 px-6 py-2 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-emerald-50 transition transform hover:scale-105 pointer-events-auto"
            >
              Start Over 🚀
            </button>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center text-white mb-6">
          <h1 className="text-3xl font-bold">
            Security+ Trainer
          </h1>

          <p className="text-slate-300 mt-2">
            Category: {selectedCategory}
          </p>
        </div>

        {/* CATEGORY BUTTONS */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {categories.map((key) => (
            <button
              key={key}
              onClick={() =>
                handleCategoryChange(key)
              }
              className={`px-4 py-2 rounded-lg font-bold transition ${
                selectedCategory === key
                  ? "bg-emerald-600 text-white"
                  : "bg-white/10 text-white/70 hover:bg-white/20"
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        {/* STATS 
        <ProgressStats
          totalWrong={wrongQuestions.length}
          totalQuestions={
            questionData[selectedCategory]
              .length
          }
          masteredCount={masteredCount}
          onReattempt={() =>
            handleCategoryChange(
              selectedCategory
            )
          }
        />*/}

        {/* QUESTION NAVIGATION INPUT */}
        <div className="mb-5">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="text-white/70 text-sm">
                Current Question: <span className="text-emerald-400 font-bold">{currentIndex + 1}</span> / {wrongQuestions.length}
              </div>
              
              <form onSubmit={handleQuestionNumberSubmit} className="flex gap-2 items-center">
                <label className="text-white/70 text-sm">Go to question:</label>
                <input
                  type="number"
                  min="1"
                  max={wrongQuestions.length}
                  value={questionNumberInput}
                  onChange={(e) => setQuestionNumberInput(e.target.value)}
                  placeholder={`1-${wrongQuestions.length}`}
                  className="w-24 px-3 py-1.5 bg-slate-900/50 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500 transition"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600/80 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition"
                >
                  Go
                </button>
              </form>
            </div>
            
            {/* Mini progress indicator */}
            <div className="mt-3 h-1 bg-slate-700/50 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500/50 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / wrongQuestions.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* FEEDBACK */}
        {feedback && (
          <div
            className={`mb-5 p-4 rounded-lg text-center font-bold ${
              feedback.startsWith("Correct")
                ? "bg-green-600 text-white"
                : "bg-red-600 text-white"
            }`}
          >
            {feedback}
          </div>
        )}

        {/* PREVIEW MODE */}
        <PreviewMode
          questions={wrongQuestions}
          currentIndex={currentIndex}
          onNext={goNext}
          onPrevious={goPrev}
          getGreenIntensity={
            getGreenIntensity
          }
          onAnswerSelect={
            handleAnswerSelect
          }
          selectedAnswer={
            selectedAnswer
          }
        />
      </div>

      {/* Add animation keyframes to your CSS */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            transform: scale(1);
          }
        }
        
        @keyframes confetti {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        
        .animate-bounceIn {
          animation: bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        .animate-confetti {
          animation: confetti 3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;