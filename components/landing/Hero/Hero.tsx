import Link from "next/link";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Container from "@/components/layout/Container";

import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} />

      <Container>
        <div className={styles.wrapper}>
          {/* Left */}

          <div className={styles.content}>
            <div className={styles.badge}>
              <Sparkles size={16} />
              AI Powered
            </div>

            <h1 className={styles.title}>
              Generate Professional
              <br />
              Emails with <span>AI</span>
            </h1>

            <p className={styles.description}>
              Create polished, personalized emails in seconds using AI. Save
              hours every week and communicate with confidence.
            </p>

            <div className={styles.actions}>
              <Button size="lg" className={styles.primaryButton} asChild>
                <Link href="/register">Get Started</Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className={styles.secondaryButton}
                asChild
              >
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>

            <div className={styles.features}>
              <span>✓ AI Powered</span>
              <span>✓ Fast</span>
              <span>✓ Secure</span>
            </div>
          </div>

          {/* Right */}

          <Card className={styles.previewCard}>
            <div className={styles.previewContent}>
              <div>
                <p className={styles.label}>Topic</p>

                <div className={styles.input}>Meeting Follow-up</div>
              </div>

              <div className={styles.row}>
                <div>
                  <p className={styles.label}>Tone</p>

                  <div className={styles.input}>Professional</div>
                </div>

                <div>
                  <p className={styles.label}>Length</p>

                  <div className={styles.input}>Medium</div>
                </div>
              </div>

              <Button className={styles.generateButton}>Generate Email</Button>

              <div className={styles.email}>
                Dear John,
                <br />
                <br />
                Thank you for taking the time to meet with us today. I truly
                appreciate the opportunity to discuss our collaboration...
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
