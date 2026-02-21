import Sidebar from "./components/Sidebar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body style={{ margin: 0 }}>
        <div
          style={{
            display: "flex",
            height: "100vh",
            background: "#111",
            color: "white",
          }}
        >
          {/* Sidebar cố định */}
          <Sidebar />

          {/* Nội dung thay đổi */}
          <main
            style={{
              flex: 1,
              padding: 24,
              overflow: "auto",
            }}
          >
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}