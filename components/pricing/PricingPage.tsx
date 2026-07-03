"use client";

import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/components/providers/AuthProvider";
import styles from "./Pricing.module.css";

const freeFeatures = [
  "5 AI generations / day",
  "Basic AI model",
  "Copy generated emails",
  "Community support",
];

const proFeatures = [
  "Unlimited generations",
  "GPT-5 & Claude models",
  "Premium templates",
  "Generation history",
  "Priority support",
  "Export emails",
];

const premiumFeatures = [
  "Everything in Pro",
  "Unlimited workspaces",
  "Team collaboration",
  "Unlimited history",
  "API access",
  "Custom AI prompts",
  "Analytics dashboard",
  "24/7 priority support",
];

export default function PricingPage() {
  const { plan, setPlan } = useAuth();
  return (
    <main className={styles.pricing}>
      <div className={styles.glow} />

      <section className={styles.hero}>
        <span className={styles.badge}>
          <Sparkles size={16} />
          Pricing
        </span>

        <h1 className={styles.title}>
          Simple pricing
          <br />
          for everyone
        </h1>

        <p className={styles.description}>
          Start for free and upgrade whenever you need more generations and
          premium AI features.
        </p>
      </section>

      <section className={styles.cards}>
        {/* FREE */}

        <Card className={styles.card}>
          <span className={styles.plan}>FREE</span>

          <h2>$0</h2>

          <p className={styles.priceText}>Forever free</p>

          <ul>
            {freeFeatures.map((feature) => (
              <li key={feature}>
                <Check size={18} />
                {feature}
              </li>
            ))}
          </ul>

          <Button
            className={styles.button}
            variant={plan === "Free" ? "outline" : "default"}
            disabled={plan === "Free"}
            onClick={() => {
              setPlan("Free");

              toast.success("Plan changed", {
                description: "You switched to the Free plan.",
              });
            }}
          >
            {plan === "Free" ? "Current Plan" : "Downgrade"}
          </Button>
        </Card>

        {/* PRO */}

        <Card className={`${styles.card} ${styles.proCard}`}>
          <div className={styles.popular}>Most Popular</div>

          <span className={styles.plan}>PRO</span>

          <h2>$19</h2>

          <p className={styles.priceText}>per month</p>

          <ul>
            {proFeatures.map((feature) => (
              <li key={feature}>
                <Check size={18} />
                {feature}
              </li>
            ))}
          </ul>

          <Button
            className={styles.button}
            disabled={plan === "Pro"}
            onClick={() => {
              setPlan("Pro");

              toast.success("Upgrade Successful!", {
                description: "You are now using the Pro plan.",
              });
            }}
          >
            {plan === "Pro" ? "Current Plan" : "Upgrade"}
          </Button>
        </Card>

        <Card className={styles.card}>
          <span className={styles.plan}>PREMIUM</span>

          <h2>$39</h2>

          <p className={styles.priceText}>per month</p>

          <ul>
            {premiumFeatures.map((feature) => (
              <li key={feature}>
                <Check size={18} />
                {feature}
              </li>
            ))}
          </ul>

          <Button
            className={styles.button}
            disabled={plan === "Premium"}
            onClick={() => {
              setPlan("Premium");

              toast.success("Welcome to Premium!", {
                description: "Premium plan activated successfully.",
              });
            }}
          >
            {plan === "Premium" ? "Current Plan" : "Upgrade"}
          </Button>
        </Card>
      </section>

      <section className={styles.compare}>
        <h2>Compare Plans</h2>

        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Free</th>
              <th>Pro</th>
              <th>Enterprise</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>AI Generations</td>
              <td>5 / day</td>
              <td>Unlimited</td>
              <td>Unlimited</td>
            </tr>

            <tr>
              <td>AI Models</td>
              <td>Basic</td>
              <td>GPT-5 / Claude</td>
              <td>All Models</td>
            </tr>

            <tr>
              <td>Email Templates</td>
              <td>Basic</td>
              <td>Premium</td>
              <td>Unlimited</td>
            </tr>

            <tr>
              <td>Generation History</td>
              <td>—</td>
              <td>✔</td>
              <td>✔</td>
            </tr>

            <tr>
              <td>Export Emails</td>
              <td>—</td>
              <td>✔</td>
              <td>✔</td>
            </tr>

            <tr>
              <td>API Access</td>
              <td>—</td>
              <td>—</td>
              <td>✔</td>
            </tr>

            <tr>
              <td>Team Collaboration</td>
              <td>—</td>
              <td>—</td>
              <td>✔</td>
            </tr>

            <tr>
              <td>Priority Support</td>
              <td>Community</td>
              <td>Priority</td>
              <td>24/7 Dedicated</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className={styles.bottomCTA}>
        <h2>Ready to upgrade?</h2>

        <p>Unlock unlimited AI email generation and premium features today.</p>

        <Button size="lg" asChild>
          <Link href="/register">Get Started</Link>
        </Button>
      </section>
    </main>
  );
}
