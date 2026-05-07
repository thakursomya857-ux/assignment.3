import React from 'react';

// Reusable header component
export const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 shadow-lg">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">📊 Student Scoreboard</h1>
        <p className="text-blue-100">Track and manage student performance across all subjects</p>
      </div>
    </header>
  );
};

export default Header;
