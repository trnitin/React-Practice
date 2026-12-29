import { NavLink, Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home.jsx";
import ModalPage from "./pages/ModalPage.jsx";
import InfiniteScrollPage from "./pages/InfiniteScrollPage.jsx";
import NestedCommentsPage from "./pages/NestedCommentsPage.jsx";
import TabsPage from "./pages/TabsPage.jsx";
import AccordionPage from "./pages/AccordionPage.jsx";
import StarRatingPage from "./pages/StarRatingPage.jsx";
import ToastPage from "./pages/ToastPage.jsx";
import ControlledFormPage from "./pages/ControlledFormPage.jsx";

const NAV = [
  { to: "/modal", label: "Modal" },
  { to: "/infinite-scroll", label: "Infinite Scroll" },
  { to: "/comments", label: "Nested Comments" },
  { to: "/tabs", label: "Tabs" },
  { to: "/accordion", label: "Accordion" },
  { to: "/rating", label: "Star Rating" },
  { to: "/toast", label: "Toast" },
  { to: "/form", label: "Controlled Form" },
];

export default function App() {
  // The whole layout is a flexbox: sidebar (fixed) + main (flex: 1).
  return (
    <div className="layout">
      <aside className="sidebar">
        <NavLink to="/" className="sidebar__brand">
          Machine Coding
        </NavLink>
        <nav className="sidebar__nav">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? "is-active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home nav={NAV} />} />
          <Route path="/modal" element={<ModalPage />} />
          <Route path="/infinite-scroll" element={<InfiniteScrollPage />} />
          <Route path="/comments" element={<NestedCommentsPage />} />
          <Route path="/tabs" element={<TabsPage />} />
          <Route path="/accordion" element={<AccordionPage />} />
          <Route path="/rating" element={<StarRatingPage />} />
          <Route path="/toast" element={<ToastPage />} />
          <Route path="/form" element={<ControlledFormPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
