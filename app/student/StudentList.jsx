"use client";

import { useState } from "react";

import SearchBox from "../components/SearchBox";

import StudentCard from "../components/StudentCard";

import { students } from "../data/students";

export default function StudentsPage() {
  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Student Dashboard</h1>

      <SearchBox
        search={search}
        setSearch={setSearch}
      />

      {filteredStudents.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
        />
      ))}
    </div>
  );
}
