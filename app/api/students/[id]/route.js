import { NextResponse } from "next/server";

const students = [
  { id: 1, name: "Deepak", course: "MCA" },
  { id: 2, name: "Arun", course: "MCA" },
  { id: 3, name: "Priya", course: "MSc Computer Science" },
];

export async function GET(request, { params }) {
  const { id } = await params;

  const student = students.find(
    (item) => item.id === Number(id)
  );

  if (!student) {
    return NextResponse.json(
      { message: "Student not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(student);
}