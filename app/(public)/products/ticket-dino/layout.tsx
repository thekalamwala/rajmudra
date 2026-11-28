import type { ReactNode } from "react";
import "./ticket-dino.css";

// Nested inside the (public) layout, which already provides Navbar + <main> + Footer.
export default function TicketDinoLayout({ children }: { children: ReactNode }) {
  return <div className="td flex-1">{children}</div>;
}
