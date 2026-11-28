import type { ReactNode } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer";
import "./ezshop.css";

export default function EzShopLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="ez flex-1">
        <main>{children}</main>
      </div>
      <Footer />
    </>
  );
}
