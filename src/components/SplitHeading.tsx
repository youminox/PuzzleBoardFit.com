import type { CSSProperties } from "react";

export default function SplitHeading({
  text,
  accent,
  className = "",
  as: Tag = "h2",
}: {
  text: string;
  accent?: { text: string; className?: string };
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const baseWords = text.trim().split(/\s+/);
  const accentWords = accent ? accent.text.trim().split(/\s+/) : [];

  return (
    <Tag className={`split ${className}`}>
      {baseWords.map((word, i) => (
        <span key={`b-${i}`} style={{ "--i": i } as CSSProperties}>
          {word}&nbsp;
        </span>
      ))}
      {accentWords.map((word, j) => (
        <span
          key={`a-${j}`}
          className={accent?.className || ""}
          style={{ "--i": baseWords.length + j } as CSSProperties}
        >
          {word}
          {j < accentWords.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}
