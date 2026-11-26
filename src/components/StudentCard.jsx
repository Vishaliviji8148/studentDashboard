import React from "react";
import "../styles/StudentCard.css";

function StudentCard({ student, onView }) {
  return (
    <div className="student-card">
      <img
        src={student.image}
        alt={student.name}
        className="student-image"
      />

      <h2>{student.name}</h2>

      <p>Register No: {student.registerNo}</p>

      <p>Department: {student.department}</p>

      <p>Year: {student.year}</p>

      <p>Email: {student.email}</p>

      <button onClick={() => onView(student)}>
        View Profile
      </button>

    </div>
  );
}

export default StudentCard;