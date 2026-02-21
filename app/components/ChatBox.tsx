"use client";

import { useEffect, useRef, useState } from "react";

type Msg = {
  role: "user" | "ai";
  content: string;
};

export default function ChatBox() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "ai", content: "Xin chào 👋 Bạn áp lực lắm đung không?" },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;

    setMessages((m) => [...m, { role: "user", content: input }]);
    setInput("");

    // giả lập AI (chưa cần API)
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { role: "ai", content: "🤖 AI đã nhận tin nhắn của bạn!" },
      ]);
    }, 600);
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: 16,
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: m.role === "user" ? "flex-end" : "flex-start",
              marginBottom: 12,
            }}
          >
            <div
              style={{
                maxWidth: "70%",
                padding: "10px 14px",
                borderRadius: 16,
                background: m.role === "user" ? "#3b82f6" : "#1f1f1f",
                color: "white",
                lineHeight: 1.4,
              }}
            >
              {m.content}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* input */}
      <div
        style={{
          display: "flex",
          padding: 12,
          borderTop: "1px solid #222",
          gap: 8,
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Nhập tin nhắn..."
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 8,
            border: "none",
            outline: "none",
            background: "#1a1a1a",
            color: "white",
          }}
        />
        <button
          onClick={send}
          style={{
            padding: "0 16px",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            background: "#3b82f6",
            color: "white",
          }}
        >
          Gửi
        </button>
      </div>
    </div>
  );
}