import pool from "@/lib/postgres";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await pool.query(
      "SELECT * FROM students ORDER BY id"
    );

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error("Database error:", error);

    return NextResponse.json(
      { message: "Unable to fetch students" },
      { status: 500 }
    );
  }
}