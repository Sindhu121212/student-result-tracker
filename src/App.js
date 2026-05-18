import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [students, setStudents] = useState([]);

  const addStudent = () => {
    if (name === "" || marks === "") {
      alert("Please enter all fields");
      return;
    }

    const percentage = marks;
    let grade = "";

    if (percentage >= 90) grade = "A+";
    else if (percentage >= 75) grade = "A";
    else if (percentage >= 60) grade = "B";
    else if (percentage >= 40) grade = "C";
    else grade = "Fail";

    const newStudent = {
      name,
      marks,
      percentage,
      grade,
    };

    setStudents([...students, newStudent]);

    setName("");
    setMarks("");
  };

  return (
    <div className="container">
      <h1>Student Result Tracker</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Marks"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
        />

        <button onClick={addStudent}>Add Result</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Marks</th>
            <th>Percentage</th>
            <th>Grade</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.marks}</td>
              <td>{student.percentage}%</td>
              <td>{student.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;