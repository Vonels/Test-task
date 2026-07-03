"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import styles from "./Dashboard.module.css";

interface DashboardContentProps {
  onGenerate: (email: string) => void;
}

export default function DashboardContent({
  onGenerate,
}: DashboardContentProps) {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Medium");
  const [instructions, setInstructions] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();

    if (!topic.trim()) {
      alert("Please enter a topic.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          tone,
          length,
          instructions,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      onGenerate(data.email);
    } catch (error) {
      console.error(error);

      alert("Failed to generate email.");
    } finally {
      setLoading(false);
    }
  }

  function clearForm() {
    setTopic("");
    setTone("Professional");
    setLength("Medium");
    setInstructions("");
  }

  return (
    <section className={styles.form}>
      <h2 className={styles.formTitle}>Generate Email</h2>

      <p className={styles.formSubtitle}>
        Let Gemini write a professional email for you.
      </p>

      <form onSubmit={handleGenerate}>
        <div className={styles.fieldinput}>
          <label>Topic</label>

          <Input
            placeholder="Meeting Follow-up..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label>Tone</label>

            <select
              className={styles.select}
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            >
              <option>Professional</option>
              <option>Friendly</option>
              <option>Formal</option>
              <option>Casual</option>
            </select>
          </div>

          <div className={styles.field}>
            <label>Length</label>
            <select
              className={styles.select}
              value={length}
              onChange={(e) => setLength(e.target.value)}
            >
              <option>Short</option>
              <option>Medium</option>
              <option>Long</option>
            </select>
          </div>
        </div>

        <div className={styles.fieldtextarea}>
          <label>Additional Instructions</label>

          <Textarea
            rows={6}
            placeholder="Example:
• Thank the client
• Mention next week's meeting
• Be polite
• Ask for feedback"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />
        </div>

        <div className={styles.actions}>
          <Button type="submit" className={styles.generate} disabled={loading}>
            {loading ? "Generating..." : "Generate Email"}
          </Button>

          <Button
            className={styles.clear}
            type="button"
            variant="outline"
            onClick={clearForm}
          >
            Clear
          </Button>
        </div>
      </form>
    </section>
  );
}
