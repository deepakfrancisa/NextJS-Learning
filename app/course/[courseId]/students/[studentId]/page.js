export default async function StudentPage({ params }) {
  const { courseId, studentId } = await params;

  return (
    <div>
      <h1>Student Course Details</h1>

      <p>Course ID: {courseId}</p>

      <p>Student ID: {studentId}</p>
    </div>
  );
}