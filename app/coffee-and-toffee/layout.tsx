import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer";
import "./coffee-landing.css";

export const metadata: Metadata = {
  title: "Coffee & Toffee, Support",
  description:
    "Friendly help for Coffee & Toffee. Search articles, email us, or chat, real support for creators and supporters.",
};

export default function CoffeeToffeeLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      {/* `.cf` owns the page ground (warm oat canvas) and grows to fill the body
          column, so no seam shows between the nav, the page and the footer. */}
      <div className="cf">
        <main className="cf-main">{children}</main>
      </div>
      <Footer />
    </>
  );
}
