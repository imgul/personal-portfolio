"use client";

import { useState } from "react";
import styles from "./signature.module.css";

type CopyMode = "formatted" | "source";

function copyPlainFallback(value: string) {
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-10000px";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("Clipboard copy was not available");
}

function copyRichFallback(html: string) {
  const holder = document.createElement("div");
  holder.contentEditable = "true";
  holder.style.position = "fixed";
  holder.style.top = "0";
  holder.style.left = "-10000px";
  holder.innerHTML = html;
  document.body.appendChild(holder);

  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(holder);
  selection?.removeAllRanges();
  selection?.addRange(range);
  const copied = document.execCommand("copy");
  selection?.removeAllRanges();
  holder.remove();
  if (!copied) throw new Error("Rich clipboard copy was not available");
}

async function copyHtmlSource(html: string) {
  try {
    await navigator.clipboard.writeText(html);
  } catch {
    copyPlainFallback(html);
  }
}

async function copyFormattedSignature(html: string, plainText: string) {
  try {
    if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") {
      throw new Error("Rich clipboard API is unavailable");
    }

    const item = new ClipboardItem({
      "text/html": new Blob([html], { type: "text/html" }),
      "text/plain": new Blob([plainText], { type: "text/plain" }),
    });
    await navigator.clipboard.write([item]);
  } catch {
    copyRichFallback(html);
  }
}

export default function CopyHtmlPanel({ html, plainText }: { html: string; plainText: string }) {
  const [status, setStatus] = useState("");
  const [copying, setCopying] = useState<CopyMode | null>(null);

  const copy = async (mode: CopyMode) => {
    setCopying(mode);
    setStatus("");

    try {
      if (mode === "formatted") {
        await copyFormattedSignature(html, plainText);
        setStatus("Formatted signature copied. Paste it into your email signature editor.");
      } else {
        await copyHtmlSource(html);
        setStatus("HTML source copied.");
      }
    } catch {
      setStatus("Clipboard access failed. Expand the HTML source below and copy it manually.");
    } finally {
      setCopying(null);
    }
  };

  return (
    <section className={styles.sourceSection} aria-labelledby="source-title">
      <div className={styles.sourceHeader}>
        <div>
          <p className={styles.sectionEyebrow}>02 / COPY &amp; USE</p>
          <h2 id="source-title">Copy-ready signature</h2>
          <p className={styles.sourceDescription}>
            Copy the formatted block to paste into an email signature editor, or copy the inline-styled HTML source for your own setup.
          </p>
        </div>
        <span className={styles.emailSafeBadge}>TABLE LAYOUT · INLINE STYLES</span>
      </div>

      <div className={styles.copyActions}>
        <button
          className={`${styles.copyButton} ${styles.copyButtonPrimary}`}
          type="button"
          onClick={() => void copy("formatted")}
          disabled={copying !== null}
        >
          {copying === "formatted" ? "Copying…" : "Copy formatted signature"}
        </button>
        <button
          className={`${styles.copyButton} ${styles.copyButtonSecondary}`}
          type="button"
          onClick={() => void copy("source")}
          disabled={copying !== null}
        >
          {copying === "source" ? "Copying…" : "Copy HTML source"}
        </button>
        <span className={styles.copyStatus} role="status" aria-live="polite">{status}</span>
      </div>

      <details className={styles.sourceDetails}>
        <summary className={styles.sourceSummary}>View HTML source ({html.length.toLocaleString()} characters)</summary>
        <pre className={styles.sourcePre}><code>{html}</code></pre>
      </details>
    </section>
  );
}
