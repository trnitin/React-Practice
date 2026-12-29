import { useToast } from "../context/ToastContext.jsx";

export default function ToastPage() {
  const toast = useToast();

  return (
    <div className="page">
      <h1>Toast</h1>
      <p className="muted">
        A Context-based toast system: any component calls <code>useToast()</code> and
        pushes one. Each stacks, auto-dismisses after 3s, or closes on ×. Rendered
        through a portal so it floats above everything.
      </p>

      <div className="row">
        <button className="btn" onClick={() => toast.success("Saved successfully")}>
          Success
        </button>
        <button className="btn btn--ghost" onClick={() => toast.info("Just so you know")}>
          Info
        </button>
        <button className="btn btn--danger" onClick={() => toast.error("Something failed")}>
          Error
        </button>
      </div>
      <p className="muted">Fire several quickly — they stack.</p>
    </div>
  );
}
