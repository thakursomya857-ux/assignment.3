import React from 'react';

// Filter component for displaying students by status
const ScoreFilter = ({ students, onFilterChange, selectedFilter }) => {
  const passCount = students.filter(s => s.average >= 70).length;
  const failCount = students.filter(s => s.average < 70).length;

  const filters = [
    { key: 'all', label: 'All Students', count: students.length },
    { key: 'pass', label: 'Passing (≥70)', count: passCount },
    { key: 'fail', label: 'Failing (<70)', count: failCount },
  ];

  return (
    <div className="flex gap-3 mb-6 flex-wrap">
      {filters.map((filter) => (
        <button
          key={filter.key}
          onClick={() => onFilterChange(filter.key)}
          className={`
            px-4 py-2 rounded-lg font-medium transition transform hover:scale-105
            ${selectedFilter === filter.key
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }
          `}
        >
          {filter.label} ({filter.count})
        </button>
      ))}
    </div>
  );
};

export default ScoreFilter;
