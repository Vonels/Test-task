"use client";

import { useRouter } from "next/navigation";
import { User, Mail, CreditCard, Calendar, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { supabase } from "@/lib/supabase/client";

import styles from "./Profile.module.css";

export default function ProfileCard() {
  const router = useRouter();

  async function logout() {
    await supabase.auth.signOut();

    router.push("/");
    router.refresh();
  }

  return (
    <Card className={styles.card}>
      <div className={styles.avatar}>
        <User size={42} />
      </div>

      <h2>John Doe</h2>

      <p className={styles.subtitle}>Your account information</p>

      <div className={styles.info}>
        <div className={styles.item}>
          <Mail size={18} />
          john@email.com
        </div>

        <div className={styles.item}>
          <CreditCard size={18} />
          Free Plan
        </div>

        <div className={styles.item}>
          <Calendar size={18} />
          Member since 2026
        </div>
      </div>

      <Button variant="destructive" onClick={logout} className={styles.logout}>
        <LogOut size={18} />
        Logout
      </Button>
    </Card>
  );
}
