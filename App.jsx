import React, { useState } from 'react';
import Header from './components/Header';
import StudentTable from './components/StudentTable';
import ScoreCard from './components/ScoreCard';
import ScoreFilter from './components/ScoreFilter';
import { studentsData } from './data/studentsData';
import './App.css';

function App() {
  const [students, setStudents] = useState(studentsData);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState(students[0]);
  const [editingStudent, setEditingStudent] = useState(null);

  // Filter students based on selected filter
  const getFilteredStudents = () => {
    switch (selectedFilter) {
      case 'pass':
        return students.filter(s => s.average >= 70);
      case 'fail':
        return students.filter(s => s.average < 70);
      default:
        return students;
    }
  };

  // Handle score updates with dynamic recalculation
  const handleScoreUpdate = (studentId, subject) => {
    const newScore = prompt(`Enter new ${subject} score (0-100):`);
    
    if (newScore === null) return;
    
    const score = parseInt(newScore);
    if (isNaN(score) || score < 0 || score > 100) {
      alert('Please enter a valid score between 0 and 100');
      return;
    }

    // Update student data and recalculate average
    const updatedStudents = students.map(student => {
      if (student.id === studentId) {
        const updated = { ...student, [subject]: score };
        updated.average = (updated.math + updated.science + updated.english) / 3;
        
        // Update selected student display if it matches
        if (selectedStudent.id === studentId) {
          setSelectedStudent(updated);
        }
        
        return updated;
      }
      return student;
    });

    setStudents(updatedStudents);
  };

  // Handle filter changes
  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
  };

  const filteredStudents = getFilteredStudents();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-blue-500 text-white p-6 rounded-lg shadow">
            <p className="text-sm uppercase tracking-wide opacity-90">Total Students</p>
            <p className="text-3xl font-bold">{students.length}</p>
          </div>
          <div className="bg-green-500 text-white p-6 rounded-lg shadow">
            <p className="text-sm uppercase tracking-wide opacity-90">Passing</p>
            <p className="text-3xl font-bold">{students.filter(s => s.average >= 70).length}</p>
          </div>
          <div className="bg-red-500 text-white p-6 rounded-lg shadow">
            <p className="text-sm uppercase tracking-wide opacity-90">Failing</p>
            <p className="text-3xl font-bold">{students.filter(s => s.average < 70).length}</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <ScoreFilter 
          students={students}
          onFilterChange={handleFilterChange}
          selectedFilter={selectedFilter}
        />

        {/* Main Content - Table and Score Card */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Table - Takes 3 columns */}
          <div className="lg:col-span-3">
            <StudentTable 
              students={filteredStudents}
              onScoreUpdate={handleScoreUpdate}
            />
          </div>

          {/* Score Card - Takes 1 column */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick View</h3>
              <ScoreCard student={selectedStudent} />
              
              {/* Student Selection Dropdown */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Student
                </label>
                <select
                  onChange={(e) => {
                    const student = students.find(s => s.id === parseInt(e.target.value));
                    setSelectedStudent(student);
                  }}
                  value={selectedStudent?.id}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {students.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* All Students as Score Cards - Grid View */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Students - Card View</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudents.map(student => (
              <div 
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className="cursor-pointer"
              >
                <ScoreCard student={student} />
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 py-6 border-t border-gray-200 text-center text-gray-600">
          <p>React Student Scoreboard - Component-Based Architecture with State Management</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
