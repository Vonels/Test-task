"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import styles from "./Layout.module.css";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";

export default function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu size={24} />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className={styles.sheet}>
        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            marginTop: "60px",
          }}
        >
          <Link href="/#features">Features</Link>

          <Link href="/pricing">Pricing</Link>

          <Link href="/#faq">FAQ</Link>

          <hr />

          <Link href="/login">Login</Link>

          <Link href="/register">Get Started</Link>

          <hr />

          <ThemeToggle />
        </nav>
      </SheetContent>
    </Sheet>
  );
}
