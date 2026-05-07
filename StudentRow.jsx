import React from 'react';

// Reusable StudentRow component with score update capability
const StudentRow = ({ student, onScoreUpdate }) => {
  // Conditional rendering for pass/fail status
  const getStatusBadge = (average) => {
    const isPassing = average >= 70;
    return (
      <span className={`
        px-3 py-1 rounded-full text-sm font-semibold
        ${isPassing 
          ? 'bg-green-100 text-green-800' 
          : 'bg-red-100 text-red-800'
        }
      `}>
        {isPassing ? '✓ Pass' : '✗ Fail'}
      </span>
    );
  };

  // Score cell component with conditional styling
  const ScoreCell = ({ score, subject }) => {
    let colorClass = 'text-gray-700';
    if (score >= 90) colorClass = 'text-green-700 font-bold';
    else if (score >= 80) colorClass = 'text-blue-700';
    else if (score < 70) colorClass = 'text-red-700 font-semibold';

    return (
      <td className={`px-6 py-4 text-center ${colorClass}`}>
        <div className="flex items-center justify-center gap-2">
          <span>{score}</span>
          <button
            onClick={() => onScoreUpdate(student.id, subject)}
            className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded transition"
            title={`Update ${subject} score`}
          >
            Edit
          </button>
        </div>
      </td>
    );
  };

  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50 transition">
      <td className="px-6 py-4 font-medium text-gray-900">{student.name}</td>
      <ScoreCell score={student.math} subject="math" />
      <ScoreCell score={student.science} subject="science" />
      <ScoreCell score={student.english} subject="english" />
      <td className="px-6 py-4 text-center font-bold text-gray-900">
        {student.average.toFixed(1)}
      </td>
      <td className="px-6 py-4 text-center">
        {getStatusBadge(student.average)}
      </td>
    </tr>
  );
};

export default StudentRow;
