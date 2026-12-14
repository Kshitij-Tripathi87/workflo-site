import type { ReactNode } from "react";
import { useState } from "react";

export type DocStatus = "implemented" | "preview" | "design" | "planned" | "reference";
export type DocSection = { id: string; title: string; body: ReactNode };
export type DocArticle = {
  slug: string;
  title: string;
  summary: string;
  status: DocStatus;
  updated?: string;
  sections: DocSection[];
};
export type DocGroup = { title: string; description: string; items: DocArticle[] };

export function Note({ title, kind = "info", children }: { title: string; kind?: "info" | "warning" | "success"; children: ReactNode }) {
  return <aside className={"docs-callout docs-callout-" + kind}><div className="docs-callout-title">{title}</div><div className="docs-callout-body">{children}</div></aside>;
}

export function CodeBlock({ title, language = "bash", code }: { title: string; language?: string; code: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }
  return <div className="docs-code"><div className="docs-code-head"><span>{title}</span><span className="docs-code-language">{language}</span><button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button></div><pre><code>{code}</code></pre></div>;
}

export function DataTable({ headers, rows }: { headers: string[]; rows: ReactNode[][] }) {
  return <div className="docs-table-wrap"><table className="docs-table"><thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

export function StepList({ items }: { items: { title: string; detail: ReactNode }[] }) {
  return <ol className="docs-steps">{items.map((item, index) => <li key={item.title}><span className="docs-step-number">{String(index + 1).padStart(2, "0")}</span><div><strong>{item.title}</strong><div>{item.detail}</div></div></li>)}</ol>;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="docs-inline-tag">{children}</span>;
}
