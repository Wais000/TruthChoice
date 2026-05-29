// src/components/ProgressStats.js
import React from 'react';

const ProgressStats = ({ totalWrong, totalQuestions, masteredCount, onReattempt }) => {
  const masteredPercent = totalQuestions > 0 ? Math.round((masteredCount / totalQuestions) * 100) : 0;
  const wrongPercent = totalQuestions > 0 ? Math.round((totalWrong / totalQuestions) * 100) : 0;

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex gap-6">
          <div>
            <div className="text-2xl font-bold text-white">{totalWrong}</div>
            <div className="text-xs text-slate-300">Questions to Practice</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-300">{masteredCount}</div>
            <div className="text-xs text-slate-300">Mastered (3+ correct)</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-amber-300">{wrongPercent}%</div>
            <div className="text-xs text-slate-300">Still Wrong Rate</div>
          </div>
        </div>
        
        <button
          onClick={onReattempt}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition font-medium text-sm"
        >
          🔄 Reattempt All Questions
        </button>
      </div>
      
      {/* Progress bar */}
      <div className="mt-3">
        <div className="flex justify-between text-xs text-slate-300 mb-1">
          <span>Mastery Progress</span>
          <span>{masteredPercent}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2">
          <div 
            className="bg-green-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${masteredPercent}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ProgressStats;