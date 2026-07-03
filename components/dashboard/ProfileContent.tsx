"use client";

import { useEffect, useState } from "react";
import { User, Mail, Calendar, CreditCard } from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { Card } from "@/components/ui/card";
import { supabase } from "@/lib/supabase/client";

import styles from "./Dashboard.module.css";

interface ProfileData {
  email: string;
  createdAt: string;
}

export default function ProfileContent() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const { plan } = useAuth();

  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      setProfile({
        email: user.email ?? "",
        createdAt: new Date(user.created_at).toLocaleDateString(),
      });
    }

    loadProfile();
  }, []);

  return (
    <Card className={styles.profile}>
      <div className={styles.avatar}>
        <User size={44} />
      </div>

      <h2 className={styles.profileTitle}>My Profile</h2>

      <p className={styles.profileSubtitle}>Manage your account information</p>

      <div className={styles.profileInfo}>
        <div className={styles.profileItem}>
          <Mail size={18} />
          <div>
            <span>Email</span>
            <strong>{profile?.email}</strong>
          </div>
        </div>

        <div className={styles.profileItem}>
          <CreditCard size={18} />
          <div>
            <span>Current Plan</span>
            <strong>{plan}</strong>
          </div>
        </div>

        <div className={styles.profileItem}>
          <Calendar size={18} />
          <div>
            <span>Member Since</span>
            <strong>{profile?.createdAt}</strong>
          </div>
        </div>
      </div>
    </Card>
  );
}
