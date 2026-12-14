import { useMemo, useState } from "react";
import { Link, useRouter } from "../lib/router";
import { Navbar } from "../landing/Navbar";
import { Footer } from "../landing/Footer";
import { DOC_GROUPS, ALL_DOCS, DOCS_UPDATED } from "../docs/catalog";
import type { DocArticle, DocStatus } from "../docs/types";
import "../docs/docs.css";

function statusLabel(status: DocStatus) {
  switch (status) {
    case "implemented": return "Implemented";
    case "preview": return "Development preview";
    case "design": return "Platform design";
    case "planned": return "Planned";
    default: return "Reference";
  }
}

function Status({ status }: { status: DocStatus }) {
  return <span className={"docs-status docs-status-" + status}>{statusLabel(status)}</span>;
}

function ArticleIndex() {
  return <div className="docs-home">
    <div className="docs-home-kicker">WORKFLO / DOCUMENTATION</div>
    <h1>Understand the work.<br/><span>Verify the evidence.</span></h1>
    <p className="docs-home-lede">The Workflo documentation explains the platform from the first project setup to sandboxed execution, agent orchestration, verification policies and evidence review. It is written for developers, QA engineers, platform teams, enterprise architects and security administrators.</p>
    <div className="docs-home-meta"><span>Product and engineering reference</span><span>Updated {DOCS_UPDATED}</span></div>
    <div className="docs-home-callout">
      <div><span className="docs-callout-eyebrow">CURRENT PRODUCT STATUS · 14 DEC 2026</span><strong>Four usable preview surfaces — production NO-GO</strong><p>The desktop app verifies local manifests; the shared Web App supports the tested team admission and evidence journey; the Python CLI is the usable CLI. The Go CLI remains a pilot. Real application execution, authorised-runner sandbox provisioning, verified teardown, hard-crash recovery, strict isolation and trusted production receipts remain open.</p></div>
      <a href="https://github.com/Kshitij-Tripathi87/workflo/pull/131" target="_blank" rel="noreferrer">View current implementation PR ↗</a>
    </div>
    <div className="docs-home-paths">
      <Link to="/docs/webapp-overview"><span>01 / BROWSER</span><strong>Use the shared Web App</strong><p>Move from team project setup through commit admission, deterministic inspection and evidence review.</p><b>Start with the Web App guide →</b></Link>
      <Link to="/docs/cli-overview"><span>02 / TERMINAL</span><strong>Use the Python CLI</strong><p>Install the usable CLI, run a development execution and inspect status and evidence.</p><b>Start with the Python CLI guide →</b></Link>
      <Link to="/docs/desktop-overview"><span>03 / DESKTOP</span><strong>Install Workflo Desktop</strong><p>Use the Windows or macOS preview to verify local JSON/TOML manifests at a pinned commit.</p><b>Open desktop setup →</b></Link>
      <Link to="/docs/pilot-plan"><span>04 / FIRST QA PILOT</span><strong>Prove one shared run</strong><p>Execute a pinned fixture build and prove pass, failure and cancellation in both usable surfaces.</p><b>Read the pilot plan →</b></Link>
      <Link to="/docs/agents"><span>05 / PLATFORM</span><strong>Understand agents</strong><p>Learn how agents, missions, budgets and the orchestration layer fit together.</p><b>Explore agent architecture →</b></Link>
      <Link to="/docs/api-overview"><span>06 / BUILD</span><strong>Integrate Workflo</strong><p>Use the control-plane API and understand the planned MCP integration surface.</p><b>Open the API reference →</b></Link>
    </div>
    <div className="docs-home-groups">
      <div className="docs-section-heading"><span>DOCUMENTATION LIBRARY</span><h2>Find the part of Workflo you need.</h2></div>
      <div className="docs-home-group-grid">{DOC_GROUPS.map((group) => <div className="docs-home-group" key={group.title}><strong>{group.title}</strong><p>{group.description}</p><ul>{group.items.slice(0, 4).map((item) => <li key={item.slug}><Link to={"/docs/" + item.slug}>{item.title}</Link></li>)}</ul><Link className="docs-group-all" to={"/docs/" + group.items[0].slug}>Open section →</Link></div>)}</div>
    </div>
    <div className="docs-home-footnote">Implementation status is labelled on each article. A feature described as designed or planned must not be treated as available. A passing local test suite is not production acceptance.</div>
  </div>;
}

function SearchResults({ query, items }: { query: string; items: DocArticle[] }) {
  if (!query.trim()) return null;
  return <div className="docs-search-results">
    <div className="docs-search-heading">{items.length} result{items.length === 1 ? "" : "s"} for “{query}”</div>
    {items.length === 0 ? <p>No matching article. Try a different term.</p> : items.slice(0, 8).map((item) => <Link key={item.slug} to={"/docs/" + item.slug}><strong>{item.title}</strong><span>{item.summary}</span></Link>)}
  </div>;
}

export function Docs() {
  const { path } = useRouter();
  const slug = path === "/docs" ? "" : path.replace(/^\/docs\/?/, "").replace(/\/+$/, "");
  const article = ALL_DOCS.find((item) => item.slug === slug);
  const [query, setQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    return ALL_DOCS.filter((item) => (item.title + " " + item.summary + " " + item.slug).toLowerCase().includes(needle));
  }, [query]);

  const visibleGroups = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return DOC_GROUPS;
    return DOC_GROUPS.map((group) => ({ ...group, items: group.items.filter((item) => (item.title + " " + item.summary + " " + item.slug).toLowerCase().includes(needle)) })).filter((group) => group.items.length > 0);
  }, [query]);

  const currentIndex = article ? ALL_DOCS.findIndex((item) => item.slug === article.slug) : -1;
  const previous = currentIndex > 0 ? ALL_DOCS[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < ALL_DOCS.length - 1 ? ALL_DOCS[currentIndex + 1] : null;

  async function copyPageLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1500);
    } catch {
      setCopiedLink(false);
    }
  }

  return <div className="docs-root">
    <Navbar />
    <div className="docs-topline">
      <div className="docs-topline-inner">
        <div className="docs-breadcrumb"><Link to="/">workflo</Link><span>/</span><span>docs</span>{article && <><span>/</span><span>{article.title.toLowerCase()}</span></>}</div>
        <div className="docs-search-wrap">
          <span className="docs-search-icon">⌕</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search documentation…" aria-label="Search documentation"/>
          <kbd>SEARCH</kbd>
          {query.trim() && <SearchResults query={query} items={results}/>}
        </div>
        <button className="docs-mobile-nav-toggle" type="button" onClick={() => setMobileNavOpen((value) => !value)}>{mobileNavOpen ? "Close contents" : "Contents"}</button>
      </div>
    </div>
    <div className={"docs-layout" + (mobileNavOpen ? " docs-layout-nav-open" : "")}>
      <aside className="docs-sidebar">
        <div className="docs-sidebar-intro"><span>GUIDES AND REFERENCE</span><strong>Documentation</strong></div>
        <nav aria-label="Documentation navigation">
          <Link to="/docs" className={"docs-sidebar-home" + (!article ? " active" : "")}>Overview <span>↗</span></Link>
          {visibleGroups.map((group) => <div className="docs-nav-group" key={group.title}>
            <div className="docs-nav-group-heading"><strong>{group.title}</strong><span>{String(group.items.length).padStart(2, "0")}</span></div>
            {group.items.map((item) => <Link key={item.slug} to={"/docs/" + item.slug} onClick={() => setMobileNavOpen(false)} className={"docs-nav-item" + (article?.slug === item.slug ? " active" : "")}><span>{item.title}</span><i className={"docs-nav-mark docs-nav-mark-" + item.status}/></Link>)}
          </div>)}
        </nav>
        <div className="docs-sidebar-foot"><span>PRODUCT STATUS</span><strong>Development preview</strong><p>Production release: NO-GO</p><a href="https://github.com/Kshitij-Tripathi87/workflo" target="_blank" rel="noreferrer">Workflo source ↗</a></div>
      </aside>
      <main className="docs-content">
        {article ? <article className="docs-article">
          <div className="docs-article-kicker">WORKFLO DOCUMENTATION <span>/</span> {DOC_GROUPS.find((group) => group.items.some((item) => item.slug === article.slug))?.title.toUpperCase()}</div>
          <div className="docs-article-heading">
            <div><h1>{article.title}</h1><p>{article.summary}</p></div>
            <button className="docs-copy-link" type="button" onClick={copyPageLink}>{copiedLink ? "Copied" : "Copy link"}</button>
          </div>
          <div className="docs-article-meta"><Status status={article.status}/><span>Updated {article.updated || DOCS_UPDATED}</span><span>{article.sections.length} topics</span></div>
          <div className="docs-article-body">
            {article.sections.map((section) => <section className="docs-section" key={section.id} id={section.id}><h2>{section.title}</h2>{section.body}</section>)}
          </div>
          <div className="docs-article-nav">
            {previous ? <Link to={"/docs/" + previous.slug}><span>PREVIOUS</span><strong>← {previous.title}</strong></Link> : <span/>}
            {next ? <Link to={"/docs/" + next.slug}><span>NEXT</span><strong>{next.title} →</strong></Link> : <span/>}
          </div>
          <div className="docs-feedback"><div><strong>Found something unclear?</strong><p>Documentation should follow the implementation and its evidence. Report a concrete discrepancy against the current product.</p></div><a href="https://github.com/Kshitij-Tripathi87/workflo-site/issues" target="_blank" rel="noreferrer">Open documentation issue ↗</a></div>
        </article> : slug ? <div className="docs-not-found"><span>404 / ARTICLE NOT FOUND</span><h1>This page does not exist.</h1><p>Choose an article from the navigation or return to the documentation overview.</p><Link to="/docs">Back to documentation →</Link></div> : <ArticleIndex/>}
      </main>
      {article && <aside className="docs-toc"><span>ON THIS PAGE</span><nav>{article.sections.map((section) => <a key={section.id} href={"#"+section.id}>{section.title}</a>)}</nav><div className="docs-toc-note">Feature status is labelled in each guide. Check the release status before relying on a capability.</div></aside>}
    </div>
    <Footer />
  </div>;
}
