import { Bot, Copy, FileText, ShieldCheck, Sparkles } from "lucide-react";

import Container from "@/components/layout/Container";
import { Card } from "@/components/ui/card";

import styles from "./Benefits.module.css";

const features = [
  {
    title: "AI Writing",
    description: "Generate complete emails in seconds.",
    icon: Bot,
  },
  {
    title: "Templates",
    description: "Ready-to-use prompts for every situation.",
    icon: FileText,
  },
];

const featuresRight = [
  {
    title: "One Click Copy",
    description: "Copy generated emails instantly.",
    icon: Copy,
  },
  {
    title: "Privacy",
    description: "Your data stays secure and protected.",
    icon: ShieldCheck,
  },
];

export default function Benefits() {
  return (
    <section className={styles.benefits} id="features">
      <Container>
        <div className={styles.header}>
          <span className={styles.badge}>
            <Sparkles size={16} />
            Powerful Features
          </span>

          <h2 className={styles.title}>
            Everything you need
            <br />
            to <span>write smarter</span> emails
          </h2>

          <p className={styles.description}>
            AI-powered tools designed to help professionals write faster,
            communicate better and stay productive.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Left */}

          <div className={styles.left}>
            {features.map(({ icon: Icon, title, description }, index) => (
              <Card className={styles.smallCard} key={title}>
                <div className={styles.icon}>
                  <Icon size={28} />
                </div>

                <h3>{title}</h3>

                <p>{description}</p>

                <span className={styles.number}>0{index + 1}</span>
              </Card>
            ))}
          </div>

          {/* Center */}

          <Card className={styles.mainCard}>
            <div className={styles.mainGlow} />

            <Sparkles size={60} className={styles.mainIcon} />

            <h3>
              Professional
              <br />
              <span>AI Assistant</span>
            </h3>

            <p>
              Write personalized emails with different tones, lengths and
              writing styles. Generate polished content instantly and copy it
              with one click.
            </p>

            <div className={styles.divider} />

            <div className={styles.stats}>
              <div>
                <strong>10K+</strong>
                <span>Generated Emails</span>
              </div>

              <div>
                <strong>99.9%</strong>
                <span>Uptime</span>
              </div>

              <div>
                <strong>24/7</strong>
                <span>Available</span>
              </div>
            </div>
          </Card>

          {/* Right */}

          <div className={styles.right}>
            {featuresRight.map(({ icon: Icon, title, description }, index) => (
              <Card className={styles.smallCard} key={title}>
                <div className={styles.icon}>
                  <Icon size={28} />
                </div>

                <h3>{title}</h3>

                <p>{description}</p>

                <span className={styles.number}>0{index + 3}</span>
              </Card>
            ))}
          </div>

          {/* Connection lines */}

          <div className={styles.leftTopLine} />
          <div className={styles.leftBottomLine} />

          <div className={styles.rightTopLine} />
          <div className={styles.rightBottomLine} />
        </div>
      </Container>
    </section>
  );
}
