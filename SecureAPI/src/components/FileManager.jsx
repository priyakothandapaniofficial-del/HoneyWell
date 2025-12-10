import React, { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function FileManager({ token }) {
  const [files, setFiles] = useState([]);
  const [msg, setMsg] = useState("");
  const [progress, setProgress] = useState(0);
  const fileRef = useRef();

  const location = useLocation();
  const isUploadPage = location.pathname === "/upload";

  const fetchFiles = async () => {
    try {
      const res = await fetch("https://localhost:5001/files", {
        headers: { Authorization: "Bearer " + token }
      });
      if (!res.ok) {
        setMsg("Failed to load files");
        return;
      }
      const data = await res.json();
      setFiles(data);
    } catch {
      setMsg("Failed to contact API");
    }
  };

  useEffect(() => { fetchFiles(); }, []);

  const upload = () => {
    const file = fileRef.current.files[0];
    if (!file) {
      setMsg("Select a file");
      return;
    }
    const form = new FormData();
    form.append("file", file);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "http://localhost:5001/files/upload");
    xhr.setRequestHeader("Authorization", "Bearer " + token);

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        setProgress(Math.round((e.loaded / e.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status === 200) {
        setMsg("Uploaded");
        setProgress(0);
        fetchFiles();
      } else {
        setMsg("Upload failed: " + xhr.responseText);
      }
    };

    xhr.onerror = () => setMsg("Upload error");
    xhr.send(form);
  };

  const download = async (id, name) => {
    try {
      const res = await fetch(`http://localhost:5001/files/${id}/download`, {
        headers: { Authorization: "Bearer " + token }
      });
      if (!res.ok) {
        setMsg("Failed to download");
        return;
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      setMsg("Download error");
    }
  };

  const del = async (id) => {
    if (!confirm("Delete this file?")) return;

    try {
      const res = await fetch(`http://localhost:5001/files/${id}`, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token }
      });

      if (!res.ok) {
        setMsg("Delete failed");
        return;
      }

      setMsg("Deleted");
      fetchFiles();
    } catch {
      setMsg("Delete error");
    }
  };

  return (
    <div>
      {isUploadPage && (
        <div>
          <h3>Upload</h3>
          <input type="file" ref={fileRef} />
          <button onClick={upload}>Upload</button>
          <div>Progress: {progress}%</div>
        </div>
      )}

      <h3>Your Files</h3>
      <button onClick={fetchFiles}>Refresh</button>
      <div style={{ marginTop: 10 }}>{msg}</div>

      <table border="1" cellPadding="6" style={{ marginTop: 10 }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Size</th>
            <th>UploadedAt</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {files.map((f) => (
            <tr key={f.id}>
              <td>{f.originalFileName}</td>
              <td>{f.size}</td>
              <td>{new Date(f.uploadedAt).toLocaleString()}</td>
              <td>
                <button onClick={() => download(f.id, f.originalFileName)}>Download</button>
                <button onClick={() => del(f.id)} style={{ marginLeft: 6 }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
