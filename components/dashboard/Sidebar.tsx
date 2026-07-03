"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  User,
  CreditCard,
  LogOut,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase/client";
import styles from "./Dashboard.module.css";

interface DashboardSidebarProps {
  activeTab: "dashboard" | "profile";
  setActiveTab: (tab: "dashboard" | "profile") => void;
}

export default function DashboardSidebar({
  activeTab,
  setActiveTab,
}: DashboardSidebarProps) {
  const router = useRouter();

  async function logout() {
    await supabase.auth.signOut();

    router.push("/");
    router.refresh();
  }

  return (
    <aside className={styles.sidebar}>
      <div>
        <div className={styles.logo}>
          <Sparkles size={22} />
          <span>AI Email</span>
        </div>

        <nav className={styles.nav}>
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`${styles.link} ${
              activeTab === "dashboard" ? styles.active : ""
            }`}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`${styles.link} ${
              activeTab === "profile" ? styles.active : ""
            }`}
          >
            <User size={18} />
            Profile
          </button>

          <Link href="/pricing" className={styles.link}>
            <CreditCard size={18} />
            Pricing
          </Link>

          <Button variant="outline" className={styles.logout} onClick={logout}>
            <LogOut size={18} />
            Logout
          </Button>
        </nav>
      </div>
    </aside>
  );
}
