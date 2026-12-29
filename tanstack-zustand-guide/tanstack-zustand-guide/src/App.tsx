import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import TanStackPage from "./pages/TanStackPage";
import ZustandPage from "./pages/ZustandPage";
import DemoPage from "./pages/DemoPage";

const NAV = [
  { to: "/tanstack", label: "TanStack Query" },
  { to: "/zustand", label: "Zustand" },
  { to: "/demo", label: "Both together" },
];

export default function App() {
  return (
    <div className="layout-shell">
      <aside className="sidebar">
        <NavLink to="/" className="sidebar__brand">
          TanStack + Zustand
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
          <Route path="/tanstack" element={<TanStackPage />} />
          <Route path="/zustand" element={<ZustandPage />} />
          <Route path="/demo" element={<DemoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
