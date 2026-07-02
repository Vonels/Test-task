import { ReactNode } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

import styles from "./Auth.module.css";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className={styles.wrapper}>
      {/* Left */}

      <section className={styles.left}>
        <div className={styles.glow} />

        <div className={styles.content}>
          <span className={styles.badge}>
            <Sparkles size={16} />
            AI Powered
          </span>

          <h1 className={styles.title}>
            AI Email
            <br />
            Generator
          </h1>

          <p className={styles.description}>
            Generate professional emails in seconds using artificial
            intelligence.
          </p>

          <div className={styles.features}>
            <span>✓ AI Powered</span>
            <span>✓ Fast</span>
            <span>✓ Secure</span>
          </div>

          <Link href="/" className={styles.back}>
            ← Back to website
          </Link>
        </div>
      </section>

      {/* Right */}

      <section className={styles.right}>{children}</section>
    </main>
  );
}
