import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import FileManager from "./components/FileManager";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  const onLogin = (t) => {
    setToken(t);
    localStorage.setItem("token", t);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <Router>
      <div style={{ padding: 20, fontFamily: "Arial" }}>
        <h1>Secure File Manager</h1>

        <div style={{ marginBottom: 10 }}>
          {token ? (
            <>
              <Link to="/files"><button>Files</button></Link>
              <Link to="/upload"><button>Upload</button></Link>
              <button onClick={logout} style={{ marginLeft: 10 }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"><button>Login</button></Link>
              <Link to="/register"><button>Register</button></Link>
            </>
          )}
        </div>

        <Routes>
          <Route path="/login" element={<Login onLogin={onLogin} />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/files"
            element={token ? <FileManager token={token} /> : <Navigate to="/login" />}
          />
          <Route
            path="/upload"
            element={token ? <FileManager token={token} /> : <Navigate to="/login" />}
          />
          <Route path="*" element={<Navigate to={token ? "/files" : "/login"} />} />
        </Routes>
      </div>
    </Router>
  );
}
