import React from "react";
import StudentCard from "../component/StudentCard";

export default function Dashboard({ students, onDelete, onEdit }) {
  return (
    <div>
      <h2>Dashboard</h2>
      {students.length === 0 ? (
        <p>No Student Yet</p>
      ) : (
        <div className="cards">
          {students.map((s) => (
            <StudentCard
              key={s.id}
              student={s}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}
