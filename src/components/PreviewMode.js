import React from 'react';

const PreviewMode = ({ questions, currentIndex, onNext, onPrevious, getGreenIntensity }) => {
  const currentQuestion = questions[currentIndex];

  if (!currentQuestion) return null;

  const renderHighlightedOption = (option, index) => {
    const isCorrect = currentQuestion.correctAnswers?.includes(option);  // ← was === correctAnswer
    const letter = String.fromCharCode(65 + index);

    return (
      <div
        key={index}
        className={`p-4 rounded-lg transition-all duration-300 border-2 ${
          isCorrect
            ? 'border-green-400 bg-white shadow-md'
            : 'border-gray-200 bg-gray-50'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
            isCorrect
              ? 'bg-green-500 text-white'
              : 'bg-gray-300 text-gray-600'
          }`}>
            {letter}
          </div>
          <div className="flex-1">
            {isCorrect ? (
              <>
                <p className="text-gray-800">
                  <span className="text-green-700 font-bold text-lg px-1">
                    {option.split(' ').map((word, i) => (
                      <span key={i} className="bg-yellow-200 highlight-text px-0.5">{word} </span>
                    ))}
                  </span>
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-green-700 text-sm font-semibold animate-pulse">CORRECT ANSWER</span>
                </div>
              </>
            ) : (
              <p className="text-gray-700">{option}</p>
            )}
          </div>
          {isCorrect && (
            <div className="flex-shrink-0">
              <div className="bg-green-500 text-white rounded-full p-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Derive how many correct answers this question has for the header hint
  const correctCount = currentQuestion.correctAnswers?.length ?? 1;

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-white font-semibold">
              Previewing Question {currentIndex + 1} of {questions.length}
            </span>
            <p className="text-emerald-100 text-sm mt-1">
              📖 Study Mode — {correctCount > 1 ? `${correctCount} correct answers` : "Correct answer"} highlighted in yellow
            </p>
          </div>
          <div className="bg-white/20 px-3 py-1 rounded-full">
            <span className="text-white text-sm">Preview Mode</span>
          </div>
        </div>
      </div>

      {/* Mastery Level Badge */}
      <div className="px-6 pt-4">
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
          getGreenIntensity(currentQuestion.id).includes('700') ? 'bg-green-700 text-white' :
          getGreenIntensity(currentQuestion.id).includes('500') ? 'bg-green-500 text-white' :
          getGreenIntensity(currentQuestion.id).includes('300') ? 'bg-green-300 text-gray-700' :
          'bg-gray-100 text-gray-600'
        }`}>
          <span>🏆</span>
          <span>
            {getGreenIntensity(currentQuestion.id).includes('700') ? 'Mastered (3+ correct)' :
             getGreenIntensity(currentQuestion.id).includes('500') ? 'Advanced (2 correct)' :
             getGreenIntensity(currentQuestion.id).includes('300') ? 'Learning (1 correct)' :
             'Needs Practice'}
          </span>
        </div>
      </div>

      {/* Question Text */}
      <div className="px-6 pt-4 pb-6">
        <h2 className="text-xl font-bold text-gray-800 border-l-4 border-emerald-500 pl-4">
          {currentQuestion.text}
        </h2>
      </div>

      {/* Options */}
      <div className="px-6 pb-6 space-y-3">
        {currentQuestion.options.map((option, idx) => renderHighlightedOption(option, idx))}
      </div>

      {/* Explanation Card */}
      <div className="mx-6 mb-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xl">💡</span>
            </div>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-blue-900 text-lg mb-2">Why this is correct:</h3>
            <p className="text-blue-800 leading-relaxed">{currentQuestion.explanation}</p>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="px-6 pb-6 flex gap-4">
        <button
          onClick={onPrevious}
          className="flex-1 px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-lg hover:from-gray-700 hover:to-gray-800 transition transform hover:scale-105 font-semibold shadow-md"
        >
          ◀ Previous Question
        </button>

        <button
          onClick={onNext}
          className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 transition transform hover:scale-105 font-semibold shadow-md"
        >
          Next Question ▶
        </button>
      </div>

      {/* Progress indicator */}
      <div className="px-6 pb-6">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Study Progress</span>
          <span>{currentIndex + 1} of {questions.length}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default PreviewMode;