import { useState } from 'react';

function StudentForm({ onAdd, students }) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    if (name.trim() === '') {
      setError('Name cannot be empty.');
      return;
    }

    const gradeNum = Number(grade);

    if (isNaN(gradeNum) || gradeNum < 0 || gradeNum > 100) {
      setError('Grade must be a number between 0 and 100.');
      return;
    }

    const isDuplicate = students.some(
      (student) => student.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (isDuplicate) {
      setError('A student with this name already exists.');
      return;
    }

    onAdd({
      id: Date.now(),
      name: name.trim(),
      grade: gradeNum,
    });

    setName('');
    setGrade('');
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Student Name"
        className="input"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Grade (0-100)"
        className="input"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <button type="submit" className="btn">
        Add Student
      </button>

      {error && <p className="form-error">{error}</p>}
    </form>
  );
}

export default StudentForm;