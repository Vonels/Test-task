"use client";

import { useState } from "react";

import DashboardSidebar from "@/components/dashboard/Sidebar";
import DashboardContent from "@/components/dashboard/DasgboardContent";
import ProfileContent from "@/components/dashboard/ProfileContent";
import EmailPreview from "@/components/dashboard/EmailPreview";

import styles from "@/components/dashboard/Dashboard.module.css";

export default function DashboardPage() {
  const [email, setEmail] = useState("");
  const [activeTab, setActiveTab] = useState<"dashboard" | "profile">(
    "dashboard",
  );

  return (
    <main className={styles.dashboard}>
      <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <section className={styles.content}>
        {activeTab === "dashboard" ? (
          <DashboardContent onGenerate={setEmail} />
        ) : (
          <ProfileContent />
        )}

        <EmailPreview email={email} />
      </section>
    </main>
  );
}
