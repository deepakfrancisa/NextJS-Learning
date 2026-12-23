import { registerUser } from "../action";

export default function RegisterPage() {
  return (
    <form action={registerUser}>
      <input
        name="name"
        required
        placeholder="Enter name"
      />

      <input
        name="email"
        type="email"
        required
        placeholder="Enter email"
      />

      <button type="submit">Register</button>
    </form>
  );
}