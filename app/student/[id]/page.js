import { students } from "../../data/students";

export const instant = false;

export default async function StudentDetails({ params }) {
  const { id } = await params;

  const student = students.find(
    (item) => item.id === Number(id)
  );

  if (!student) {
    return <h1>Student Not Found</h1>;
  }

  return (
    <div>
      <h1>Student Details</h1>

      <h2>{student.name}</h2>

      <p>ID: {student.id}</p>

      <p>Course: {student.course}</p>
    </div>
  );
}