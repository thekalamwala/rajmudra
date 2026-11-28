import type { ReactNode } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer";
import "./indian-sports-club.css";

export default function IndianSportsClubLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="isc flex-1">
        <main>{children}</main>
      </div>
      <Footer />
    </>
  );
}
