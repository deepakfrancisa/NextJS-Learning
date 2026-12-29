import { NextResponse } from "next/server";

const students = [];

export async function GET() {
  return NextResponse.json(students);
}

export async function POST(request) {
  try {
    const body = await request.json();

    const { name, email, course } = body;

    if (!name || !email || !course) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const newStudent = {
      id: Date.now(),
      name,
      email,
      course,
    };

    students.push(newStudent);

    return NextResponse.json(
      {
        message: "Student created successfully",
        student: newStudent,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { message: "Invalid request body" },
      { status: 400 }
    );
  }
}