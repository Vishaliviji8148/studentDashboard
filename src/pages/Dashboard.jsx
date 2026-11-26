import React, { useState } from "react";
import students from "../data/students";
import StudentCard from "../components/StudentCard";
import "../styles/Dashboard.css";

function Dashboard() {
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <div className="dashboard">

      <h1>Student Card Management System</h1>

      <p>Manage Student Information Easily</p>

      <div className="student-container">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onView={setSelectedStudent}
          />
        ))}
      </div>

      {selectedStudent && (
        <div className="student-details">
          <h2>Student Details</h2>
          <p>Name: {selectedStudent.name}</p>
          <p>Register No: {selectedStudent.registerNo}</p>
          <p>Department: {selectedStudent.department}</p>
          <p>Email: {selectedStudent.email}</p>

          <button onClick={() => setSelectedStudent(null)}>
            Close
          </button>
        </div>
      )}

    </div>
  );
}

export default Dashboard;