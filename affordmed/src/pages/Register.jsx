import React, { useState } from "react";
import { registerUser } from "../api/register";

function Register() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [githubUsername, setGithubUsername] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    try {
      await registerUser({
        email,
        name,
        githubUsername,
        rollNo,
        accessCode: "TKfCWZ"
      });
      setMessage("✅ Registered successfully!");
    } catch {
      setMessage("❌ Registration failed");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Roll No" onChange={(e) => setRollNo(e.target.value)} />
      <input placeholder="Github Username" onChange={(e) => setGithubUsername(e.target.value)} />
      <button onClick={handleRegister}>Register</button>
      <p>{message}</p>
    </div>
  );
}

export default Register;
