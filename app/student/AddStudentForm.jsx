"use client";

import { useState } from "react";

export default function AddStudentForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("MCA");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          course,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to add student");
      }

      setMessage(result.message);

      setName("");
      setEmail("");
      setCourse("MCA");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Student name"
        required
      />

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Student email"
        required
      />

      <select
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      >
        <option value="MCA">MCA</option>
        <option value="MSc Computer Science">
          MSc Computer Science
        </option>
        <option value="BSc Computer Science">
          BSc Computer Science
        </option>
      </select>

      <button type="submit" disabled={loading}>
        {loading ? "Adding Student..." : "Add Student"}
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}