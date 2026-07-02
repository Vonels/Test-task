"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase/client";
import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/button";
import Container from "./Container";

export default function Navbar() {
  const router = useRouter();

  const { user } = useAuth();

  async function logout() {
    await supabase.auth.signOut();

    router.push("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          {/* Logo */}

          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <div className="h-3 w-3 rounded-full bg-blue-500" />
            AI Email
          </Link>

          {/* Navigation */}

          <div className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            <Link href="/#features" className="transition hover:text-white">
              Features
            </Link>

            <Link href="/pricing" className="transition hover:text-white">
              Pricing
            </Link>

            <Link href="/#faq" className="transition hover:text-white">
              FAQ
            </Link>
          </div>

          {/* Actions */}

          <div className="flex items-center gap-3">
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
          </div>
        </nav>
      </Container>
    </header>
  );
}
