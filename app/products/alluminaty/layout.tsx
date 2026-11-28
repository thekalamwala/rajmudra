import type { ReactNode } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer";
import "./alluminaty.css";

export default function AlluminatyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <div
        className="az flex-1"
      >
        <main>{children}</main>
      </div>
      <Footer />
    </>
  );
}
