import { Link } from "react-router-dom";

const SECTIONS = [
  { to: "/basics", label: "1 · TS Basics", blurb: "Types, interfaces, unions, generics, utility types." },
  { to: "/state", label: "2 · Props, State & Events", blurb: "Typed props, events, useState, useReducer." },
  { to: "/patterns", label: "3 · Hooks, Generics & HOC", blurb: "Custom hooks, generic components, HOCs." },
  { to: "/components", label: "4 · UI Components", blurb: "Our components, all re-typed." },
  { to: "/redux", label: "5 · Redux + RTK Query", blurb: "Typed store, hooks, queries & mutations." },
];

export default function Home() {
  return (
    <div className="page">
      <h1>TypeScript + React — one-stop guide</h1>
      <p className="muted">
        Read the sections in order (sidebar or below). Each page is a working
        demo; the <strong>teaching lives in the comments of every file</strong> and
        in <code>TUTORIAL.md</code>. Tests are in <code>src/test</code>.
      </p>
      <div className="card-grid">
        {SECTIONS.map((s) => (
          <Link key={s.to} to={s.to} className="card">
            <h3>{s.label}</h3>
            <p className="muted">{s.blurb}</p>
          </Link>
        ))}
      </div>
      <p className="muted" style={{ marginTop: 24 }}>
        Run: <code>npm install</code> → <code>npm run dev</code>. Typecheck:{" "}
        <code>npm run typecheck</code>. Tests: <code>npm test</code>.
      </p>
    </div>
  );
}
