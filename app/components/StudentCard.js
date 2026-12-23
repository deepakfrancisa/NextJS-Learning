export default function StudentCard({ student }) {
  return (
    <div>
      <h2>{student.name}</h2>

      <p>Course: {student.course}</p>

      <p>ID: {student.id}</p>
    </div>
  );
}