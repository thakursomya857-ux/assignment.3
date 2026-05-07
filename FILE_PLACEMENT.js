// File Placement Guide for React Student Scoreboard

// STEP 1: Create the project
// Command: npm create vite@latest student-scoreboard -- --template react

// STEP 2: Install dependencies
// Commands:
// - npm install
// - npm install -D tailwindcss postcss autoprefixer
// - npx tailwindcss init -p

// STEP 3: Copy files to these locations:

/*
📦 student-scoreboard/
├── 📄 package.json           → Copy to root
├── 📄 vite.config.js         → Copy to root
├── 📄 tailwind.config.js     → Copy to root
├── 📄 postcss.config.js      → Copy to root
├── 📄 index.html             → Copy to root
│
├── 📁 src/
│   ├── 📄 main.jsx           → Copy here
│   ├── 📄 App.jsx            → Copy here
│   ├── 📄 App.css            → Copy here
│   ├── 📄 index.css          → Copy here
│   │
│   ├── 📁 components/
│   │   ├── 📄 Header.jsx
│   │   ├── 📄 StudentTable.jsx
│   │   ├── 📄 StudentRow.jsx
│   │   ├── 📄 ScoreCard.jsx
│   │   └── 📄 ScoreFilter.jsx
│   │
│   └── 📁 data/
│       └── 📄 studentsData.js
*/

// STEP 4: Run the development server
// Command: npm run dev

// Open http://localhost:5173 in your browser

// ============================================

// COMPONENT DEPENDENCIES TREE:

/*
App.jsx (Main Component - uses state)
├── Header.jsx                      (Presentational)
├── StudentTable.jsx                (Container)
│   └── StudentRow.jsx              (Presentational - receives props)
│       └── Uses StudentRow logic
├── ScoreFilter.jsx                 (Presentational)
├── ScoreCard.jsx                   (Presentational)
└── Data: studentsData.js           (Sample data)

State Flow:
App State (students, selectedFilter, selectedStudent)
    ↓
Updated via: handleScoreUpdate(), handleFilterChange()
    ↓
Passed to components via props
    ↓
Components render UI based on props
*/

// ============================================

// KEY REACT CONCEPTS USED:

/*
1. useState Hook
   const [students, setStudents] = useState(studentsData);

2. Props Passing
   <StudentRow student={student} onScoreUpdate={handleScoreUpdate} />

3. Array Mapping
   {students.map(student => <StudentRow key={student.id} {...props} />)}

4. Conditional Rendering
   {isPassing ? <GreenBadge /> : <RedBadge />}

5. Ternary Operators for Styling
   className={isPassing ? 'text-green-700' : 'text-red-700'}

6. Event Handlers
   onClick={() => onScoreUpdate(studentId, subject)}

7. State Updates with Recalculation
   const updated = { ...student, [subject]: score };
   updated.average = (math + science + english) / 3;
*/

// ============================================

// FEATURES TO TEST:

/*
✓ Load the app - See all students in table
✓ Click Edit button - Update a score
✓ Click filter buttons - Filter by Pass/Fail
✓ Click a score card - Select student in quick view
✓ Use dropdown - Switch between students
✓ Hover effects - Cards scale up
✓ Responsive design - Resize browser window
*/
