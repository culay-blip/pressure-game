"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const Item = (href: string, label: string) => (
    <Link href={href} style={{ textDecoration: "none" }}>
      <div
        style={{
          padding: "16px",
          cursor: "pointer",
          background: pathname === href ? "#222" : "transparent",
          borderBottom: "1px solid #333",
          color: "white",
        }}
      >
        {label}
      </div>
    </Link>
  );

  return (
    <div
      style={{
        width: 200,
        background: "#000",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {Item("/", "CHAT")}
      {Item("/game", "GAME")}
      {Item("/setting", "SETTING")}
    </div>
  );
}