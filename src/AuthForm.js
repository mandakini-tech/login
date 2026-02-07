import React, { useState } from "react";

export default function AuthForm({ onLoginSuccess }) {
  const [role, setRole] = useState("user");

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      role: role,
    };

    // ✅ Allow BOTH user and admin
    if (data.role === "admin") {
      if (data.password === "1234") {
        onLoginSuccess(); // admin → home
      } else {
        alert("Invalid admin password");
      }
    } else {
      // user login → home
      onLoginSuccess();
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" required />
        <input type="email" name="email" placeholder="Email" required />
        <input type="password" name="password" placeholder="Password" required />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
