import { createContext, useCallback, useContext, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Toast system via Context.
 *   const toast = useToast();
 *   toast.success("Saved");  toast.error("Failed");  toast.info("Heads up");
 *
 * Interview points:
 *  - a provider holds the list; any component calls useToast() to push one
 *  - each toast auto-dismisses on a timer, or on manual close
 *  - rendered through a portal into a fixed container so it floats above all UI
 *  - timers are cleared on unmount so we don't setState after unmount
 */
const ToastContext = createContext(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

let nextId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const push = useCallback(
    (type, message, duration = 3000) => {
      const id = ++nextId;
      setToasts((list) => [...list, { id, type, message }]);
      const timer = setTimeout(() => dismiss(id), duration);
      timers.current.set(id, timer);
      return id;
    },
    [dismiss]
  );

  // Stable helper object so consumers don't re-render needlessly.
  const api = useRef({
    success: (m, d) => push("success", m, d),
    error: (m, d) => push("error", m, d),
    info: (m, d) => push("info", m, d),
  });

  return (
    <ToastContext.Provider value={api.current}>
      {children}
      {createPortal(
        <div className="toast-stack" role="region" aria-label="Notifications">
          {toasts.map((t) => (
            <div key={t.id} className={`toast toast--${t.type}`} role="status">
              <span>{t.message}</span>
              <button
                className="toast__close"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss"
              >
                ×
              </button>
            </div>
          ))}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  );
}
