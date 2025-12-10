import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const submit = async () => {
    setMsg("Logging in...");

    try {
      const res = await fetch("https://localhost:5001/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      if (!res.ok) {
        const err = await res.json();
        setMsg(err.error || "Login failed");
        return;
      }

      const data = await res.json();
      onLogin(data.token);
      navigate("/files");

    } catch (ex) {
      setMsg("Failed to contact API");
    }
  };

  return (
    <>
      <div>
        <input placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
      </div>
      <div>
        <input placeholder="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button onClick={()=>submit()}>Login</button>
      <div>{msg}</div>
    </>
  );
}
