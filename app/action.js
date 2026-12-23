"use server";

export async function registerUser(formData) {
  const name = formData.get("name");
  const email = formData.get("email");

  if (!name || !email) {
    return {
      success: false,
      message: "Name and email are required",
    };
  }

  // Here you could save the data to a database.

  return {
    success: true,
    message: "Registration successful!",
  };
}