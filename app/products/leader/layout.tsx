import type { ReactNode } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer";
import "./leader.css";

export default function LeaderLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="lf flex-1">
        <main>{children}</main>
      </div>
      <Footer />
    </>
  );
}

