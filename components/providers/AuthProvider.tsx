"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";

type Plan = "Free" | "Pro" | "Premium";

interface AuthContextType {
  user: User | null;
  loading: boolean;

  plan: Plan;
  setPlan: React.Dispatch<React.SetStateAction<Plan>>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,

  plan: "Free",

  setPlan: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [plan, setPlan] = useState<Plan>("Free");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        plan,
        setPlan,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
