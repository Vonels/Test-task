"use client";

import { useState } from "react";

import { Copy, Check } from "lucide-react";

import { Button } from "@/components/ui/button";

import styles from "./Dashboard.module.css";

interface EmailPreviewProps {
  email: string;
}

export default function EmailPreview({ email }: EmailPreviewProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!email) return;

    await navigator.clipboard.writeText(email);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <div className={styles.preview}>
      <div className={styles.previewHeader}>
        <h2>Generated Email</h2>

        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          disabled={!email}
          className={styles.copyButton}
        >
          {copied ? (
            <>
              <Check size={16} />
              Copied
            </>
          ) : (
            <>
              <Copy size={16} />
              Copy
            </>
          )}
        </Button>
      </div>

      <div className={styles.previewBody}>
        {email ? (
          <pre>{email}</pre>
        ) : (
          <div className={styles.empty}>
            <h3>No email generated yet</h3>

            <p>
              Fill out the form and click
              <strong> Generate Email </strong>
              to see the result here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
