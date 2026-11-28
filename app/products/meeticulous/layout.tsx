import type { ReactNode } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer";
import "./case-study.css";

export default function CaseStudyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <div
        className="sx flex-1"
      >
        <main className="sx-main">{children}</main>
      </div>
      <Footer />
    </>
  );
}
