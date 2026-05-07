import React from 'react';

// Score card component displaying individual student info
const ScoreCard = ({ student }) => {
  const isPassing = student.average >= 70;
  
  return (
    <div className={`
      p-6 rounded-lg shadow-md border-l-4 transition transform hover:scale-105
      ${isPassing 
        ? 'bg-green-50 border-green-500' 
        : 'bg-red-50 border-red-500'
      }
    `}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{student.name}</h3>
          <p className="text-sm text-gray-600">ID: {student.id}</p>
        </div>
        <span className={`
          px-3 py-1 rounded-full text-xs font-bold
          ${isPassing 
            ? 'bg-green-200 text-green-800' 
            : 'bg-red-200 text-red-800'
          }
        `}>
          {isPassing ? 'PASS' : 'FAIL'}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <p className="text-xs text-gray-600 uppercase">Math</p>
          <p className="text-2xl font-bold text-blue-600">{student.math}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-600 uppercase">Science</p>
          <p className="text-2xl font-bold text-purple-600">{student.science}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-600 uppercase">English</p>
          <p className="text-2xl font-bold text-orange-600">{student.english}</p>
        </div>
      </div>

      <div className="bg-white rounded p-3 text-center">
        <p className="text-xs text-gray-600 uppercase mb-1">Average Score</p>
        <p className={`text-3xl font-bold ${isPassing ? 'text-green-600' : 'text-red-600'}`}>
          {student.average.toFixed(1)}
        </p>
      </div>
    </div>
  );
};

export default ScoreCard;
