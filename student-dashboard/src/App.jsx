import { useState } from 'react';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentControls from './components/StudentControls';
import './styles/lab_styles.css';

const initialStudents = [
  { id: 1, name: 'Ali', grade: 85 },
  { id: 2, name: 'Siti', grade: 72 },
  { id: 3, name: 'Rahim', grade: 55 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('high');

  const addStudent = (newStudent) => {
    setStudents((prevStudents) => [...prevStudents, newStudent]);
  };

  const deleteStudent = (id) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
  };

  const filteredStudents = students.filter((student) => {
    if (filter === 'pass') return student.grade >= 60;
    if (filter === 'fail') return student.grade < 60;
    return true;
  });

  const searchedStudents = filteredStudents.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  const sortedStudents = [...searchedStudents].sort((a, b) => {
    if (sort === 'high') return b.grade - a.grade;
    if (sort === 'low') return a.grade - b.grade;
    return 0;
  });

  const visibleStudents = sortedStudents;

  const showSearchEmpty = visibleStudents.length === 0 && search !== '';

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>
      <StudentForm onAdd={addStudent} students={students} />
      <StudentControls
        filter={filter}
        setFilter={setFilter}
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
      />

      {showSearchEmpty ? (
        <p className="no-data">
          No students match "<em>{search}</em>"
        </p>
      ) : (
        <StudentList students={visibleStudents} onDelete={deleteStudent} />
      )}
    </div>
  );
}

export default App;