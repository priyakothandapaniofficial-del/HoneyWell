import React, {useState} from "react";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async () => {
    setMsg("Registering...");
    try {
      const res = await fetch("https://localhost:5001/auth/register", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({username, password})
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.error || "Registration failed");
        return;
      }
      setMsg("Registered. You can now login.");
    } catch (ex) {
      setMsg("Failed to contact API");
    }
  };

  return (
    <>
      <div><input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} /></div>
      <div><input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
      <button onClick={()=>submit()}>Register</button>
      <div>{msg}</div>
    </>
  );
}