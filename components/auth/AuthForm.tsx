"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase/client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import styles from "./Auth.module.css";

interface AuthFormProps {
  type: "login" | "register";
}

export default function AuthForm({ type }: AuthFormProps) {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);

    try {
      if (type === "register") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        alert("Account created successfully!");
        router.push("/login");
      }

      if (type === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push("/dashboard");
      }
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className={styles.card}>
      <h2 className={styles.formTitle}>
        {type === "login" ? "Welcome Back" : "Create Account"}
      </h2>

      <p className={styles.formDescription}>
        {type === "login"
          ? "Sign in to continue."
          : "Create your AI Email account."}
      </p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <Label>Email</Label>

          <Input
            type="email"
            placeholder="john@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <Label>Password</Label>

          <Input
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button type="submit" className={styles.submit} disabled={loading}>
          {loading
            ? "Loading..."
            : type === "login"
              ? "Login"
              : "Create Account"}
        </Button>
      </form>

      <p className={styles.switch}>
        {type === "login"
          ? "Don't have an account?"
          : "Already have an account?"}

        <Link href={type === "login" ? "/register" : "/login"}>
          {type === "login" ? " Register" : " Login"}
        </Link>
      </p>
    </Card>
  );
}
