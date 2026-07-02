import { Clock3, ShieldCheck, Sparkles } from "lucide-react";

import { Card } from "@/components/ui/card";
import Container from "@/components/layout/Container";

import styles from "./About.module.css";

const features = [
  {
    icon: Clock3,
    title: "Save Time",
    description:
      "Generate professional emails in seconds instead of spending valuable time writing from scratch.",
  },
  {
    icon: Sparkles,
    title: "AI Personalized",
    description:
      "Create emails tailored to your tone, audience and purpose with the power of AI.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Reliable",
    description:
      "Your data stays protected while you focus on communication, not formatting.",
  },
];

export default function About() {
  return (
    <section className={styles.about} id="features">
      <Container>
        <div className={styles.header}>
          <span className={styles.badge}>Why Choose Us</span>

          <h2 className={styles.title}>
            Everything you need to create better emails
          </h2>

          <p className={styles.description}>
            Designed for professionals who want to write faster, communicate
            better and save valuable time every day.
          </p>
        </div>

        <div className={styles.cards}>
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} className={styles.card}>
              <div className={styles.icon}>
                <Icon size={28} />
              </div>

              <h3>{title}</h3>

              <p>{description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
