import ChatBox from "./components/ChatBox";

export default function ChatPage() {
  return (
    <div style={{ height: "100%" }}>
      <h1 style={{ marginBottom: 12 }}>💬 Chat</h1>

      <div
        style={{
          height: "calc(100vh - 80px)",
          background: "#0f0f0f",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        <ChatBox />
      </div>
    </div>
  );
}