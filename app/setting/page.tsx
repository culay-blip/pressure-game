"use client";

import { useEffect, useState } from "react";

export default function SettingPage() {
  const [username, setUsername] = useState("");
  const [aiName, setAiName] = useState("AI Bot");
  const [language, setLanguage] = useState("vi");

  // load setting
  useEffect(() => {
    setUsername(localStorage.getItem("username") || "");
    setAiName(localStorage.getItem("aiName") || "AI Bot");
    setLanguage(localStorage.getItem("language") || "vi");
  }, []);

  // save setting
  const save = () => {
    localStorage.setItem("username", username);
    localStorage.setItem("aiName", aiName);
    localStorage.setItem("language", language);
    alert("✅ Đã lưu setting");
  };

  return (
    <div style={{ padding: 24, maxWidth: 500 }}>
      <h1 style={{ fontSize: 24, marginBottom: 20 }}>
        ⚙️ Setting chung
      </h1>

      {/* USER NAME */}
      <div style={{ marginBottom: 16 }}>
        <label>Tên người dùng</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Nhập tên của bạn"
          style={inputStyle}
        />
      </div>

      {/* AI NAME */}
      <div style={{ marginBottom: 16 }}>
        <label>Tên AI</label>
        <input
          value={aiName}
          onChange={(e) => setAiName(e.target.value)}
          placeholder="Ví dụ: Jarvis"
          style={inputStyle}
        />
      </div>

      {/* LANGUAGE */}
      <div style={{ marginBottom: 24 }}>
        <label>Ngôn ngữ</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={inputStyle}
        >
          <option value="vi">Tiếng Việt</option>
          <option value="en">English</option>
        </select>
      </div>

      <button onClick={save} style={btnStyle}>
        💾 Lưu cài đặt
      </button>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: 10,
  marginTop: 6,
  borderRadius: 8,
  background: "#111",
  color: "white",
  border: "1px solid #333",
};

const btnStyle: React.CSSProperties = {
  padding: "10px 16px",
  borderRadius: 8,
  background: "#2563eb",
  color: "white",
  border: "none",
  cursor: "pointer",
};