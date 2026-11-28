import type { ReactNode } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer";
import "./marketing-bug.css";

export default function MarketingBugLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="mb flex-1">
        <main>{children}</main>
      </div>
      <Footer />
    </>
  );
}
