import React from 'react';
import StudentRow from './StudentRow';

// Table component that renders all students
const StudentTable = ({ students, onScoreUpdate }) => {
  return (
    <div className="overflow-x-auto shadow-md rounded-lg">
      <table className="w-full bg-white">
        <thead className="bg-gray-100 sticky top-0">
          <tr className="border-b-2 border-gray-300">
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">Math</th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">Science</th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">English</th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">Average</th>
            <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <StudentRow 
              key={student.id} 
              student={student}
              onScoreUpdate={onScoreUpdate}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
