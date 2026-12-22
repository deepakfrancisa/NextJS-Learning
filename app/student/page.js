import Link from "next/link";

import { students } from "../data/students";

export default function StudentsPage() {
  return (
    <div>
      <h1>Students List</h1>

      {students.map((student) => (
        <div key={student.id}>
          <h2>{student.name}</h2>

          <p>{student.course}</p>

          <Link href={`/students/${student.id}`}>
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}