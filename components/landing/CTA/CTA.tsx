import Link from "next/link";

import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";

import styles from "./CTA.module.css";

export default function CTA() {
  return (
    <section className={styles.cta}>
      <Container>
        <div className={styles.card}>
          <div className={styles.glow} />

          <div className={styles.content}>
            <span className={styles.badge}>🚀 Get Started Today</span>

            <h2 className={styles.title}>
              Ready to write
              <br />
              better emails?
            </h2>

            <p className={styles.description}>
              Join thousands of professionals using AI to generate high-quality
              emails in seconds and save hours every week.
            </p>

            <div className={styles.actions}>
              <Button size="lg" asChild>
                <Link href="/register">Get Started</Link>
              </Button>

              <Button className={styles.outline} size="lg" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
            <div className={styles.trust}>
              <div className={styles.trustItem}>✓ No credit card required</div>

              <div className={styles.trustItem}>✓ Free plan available</div>

              <div className={styles.trustItem}>✓ Cancel anytime</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
