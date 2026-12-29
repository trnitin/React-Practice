import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import BasicsPage from "./pages/BasicsPage";
import StatePage from "./pages/StatePage";
import PatternsPage from "./pages/PatternsPage";
import ComponentsPage from "./pages/ComponentsPage";
import ReduxPage from "./pages/ReduxPage";

interface NavEntry {
  to: string;
  label: string;
}

const NAV: NavEntry[] = [
  { to: "/basics", label: "1 · TS Basics" },
  { to: "/state", label: "2 · Props, State & Events" },
  { to: "/patterns", label: "3 · Hooks, Generics & HOC" },
  { to: "/components", label: "4 · UI Components" },
  { to: "/redux", label: "5 · Redux + RTK Query" },
];

export default function App() {
  return (
    <div className="layout-shell">
      <aside className="sidebar">
        <NavLink to="/" className="sidebar__brand">
          TS + React Guide
        </NavLink>
        <nav className="sidebar__nav">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `sidebar__link ${isActive ? "is-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/basics" element={<BasicsPage />} />
          <Route path="/state" element={<StatePage />} />
          <Route path="/patterns" element={<PatternsPage />} />
          <Route path="/components" element={<ComponentsPage />} />
          <Route path="/redux" element={<ReduxPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
