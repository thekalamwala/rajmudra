import type { ReactNode } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer";
import "./the-parliament.css";

export default function TheParliamentLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="tp flex-1">
        <main>{children}</main>
      </div>
      <Footer />
    </>
  );
}
