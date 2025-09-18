import React, { useState } from "react";
import { getAuthToken } from "../api/auth";


function Login() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    try {
      const res = await getAuthToken({
        email,
        name,
        rollNo,
        accessCode: "TKfCWZ",
        clientID: localStorage.getItem("clientID"),
        clientSecret: localStorage.getItem("clientSecret")
      });

      if (res.accessToken) {
        setMessage("✅ Auth successful");
      } else {
        setMessage("❌ Auth failed");
      }
    } catch {
      setMessage("❌ Login failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Roll No" onChange={(e) => setRollNo(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      <p>{message}</p>
    </div>
  );
}

export default Login;
