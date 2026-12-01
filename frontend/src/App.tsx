import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5500/api/students";

// The shape of one student — must match your Mongoose model
interface Student {
  _id: string;
  name: string;
  fatherName: string;
  rollNumber: string;
  className: number;
  section: string;
  gender: string;
  age: number;
  dateOfBirth: string;
  email: string;
  phone: string;
  guardianName: string;
  guardianPhone: string;
  address: string;
  admissionDate: string;
  status: string;
}

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // READ — get all students when the page loads
  useEffect(() => {
    fetch(API)
      .then((res) => { console.log(res); return res.json(); })
      .then((data: Student[]) => {
        setStudents(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // DELETE — delete one student, then remove it from the screen
  const handleDelete = async (id: string, name: string): Promise<void> => {
    if (!window.confirm(`Delete ${name}?`)) return;
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setStudents(students.filter((s) => s._id !== id));
  };

  if (loading) return <p className="loading">Loading students...</p>;

  return (
    <div className="container">
      <h1>Student Management System</h1>
      <p>Total students: {students.length}</p>

      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Class</th>
            <th>Section</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.rollNumber}</td>
              <td>{s.name}</td>
              <td>{s.className}</td>
              <td>{s.section}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>
                <button className="delete-btn" onClick={() => handleDelete(s._id, s.name)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;