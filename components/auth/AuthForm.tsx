"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase/client";
import { Eye, EyeOff } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import styles from "./Auth.module.css";

interface AuthFormProps {
  type: "login" | "register";
}

export default function AuthForm({ type }: AuthFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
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

        toast.success("Account created!", {
          description: "You can now sign in to your account.",
        });

        router.push("/login");
      }

      if (type === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        toast.success("Welcome back!", {
          description: "Successfully logged in.",
        });

        router.push("/dashboard");
      }
    } catch (error) {
      if (error instanceof Error) {
        toast.error("Authentication failed", {
          description: error.message,
        });
      } else {
        toast.error("Something went wrong");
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

        <div className={styles.passwordField}>
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            className={styles.eyeButton}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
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
