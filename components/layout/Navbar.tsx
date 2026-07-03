"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import styles from "./Layout.module.css";

import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";
import Container from "./Container";

import { supabase } from "@/lib/supabase/client";
import { useAuth } from "@/components/providers/AuthProvider";

import { Button } from "@/components/ui/button";

export default function Navbar() {
  const router = useRouter();

  const { user } = useAuth();

  async function logout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  return (
    <header className={styles.header}>
      <Container>
        <nav className={styles.navbar}>
          {/* Logo */}

          <Link href="/" className={styles.logo}>
            <div className={styles.logoDot} />
            AI Email
          </Link>

          {/* Desktop Navigation */}

          <div className={styles.links}>
            <Link href="/#features">Features</Link>

            <Link href="/pricing">Pricing</Link>

            <Link href="/#faq">FAQ</Link>
          </div>

          {/* Desktop Actions */}

          <div className={styles.actions}>
            {user ? (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/dashboard">Profile</Link>
                </Button>

                <Button onClick={logout}>Logout</Button>
              </>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/login">Login</Link>
                </Button>

                <Button asChild>
                  <Link href="/register">Get Started</Link>
                </Button>
              </>
            )}

            <ThemeToggle />
          </div>

          {/* Mobile */}

          <div className={styles.mobile}>
            <ThemeToggle />

            <MobileMenu />
          </div>
        </nav>
      </Container>
    </header>
  );
}
