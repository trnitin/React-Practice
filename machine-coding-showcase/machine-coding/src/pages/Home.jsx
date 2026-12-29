import { Link } from "react-router-dom";

const BLURBS = {
  "/modal": "Portal, focus trap, Escape, scroll lock.",
  "/infinite-scroll": "IntersectionObserver, load-on-scroll, end state.",
  "/comments": "Recursive tree, reply + collapse, immutable update by id.",
  "/tabs": "role=tablist, aria-selected, arrow-key nav.",
  "/accordion": "Open-set state, single vs multiple, aria-expanded.",
  "/rating": "Hover preview vs value, click, keyboard.",
  "/toast": "Context + hook, auto-dismiss, portal stack.",
  "/form": "Controlled inputs, own validation, inline errors.",
};

export default function Home({ nav }) {
  return (
    <div className="page">
      <h1>Machine Coding Showcase</h1>
      <p className="muted">
        One repo, one page per pattern. Each is self-contained and commented with
        the specific things interviewers push on. Pick one from the sidebar, or below.
      </p>
      <div className="card-grid">
        {nav.map((item) => (
          <Link key={item.to} to={item.to} className="card">
            <h3>{item.label}</h3>
            <p className="muted">{BLURBS[item.to]}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
