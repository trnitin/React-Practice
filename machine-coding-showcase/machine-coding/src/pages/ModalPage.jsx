import { useState } from "react";
import Modal from "../components/Modal.jsx";

export default function ModalPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="page">
      <h1>Modal</h1>
      <p className="muted">
        Portal, focus trap (Tab cycles inside), Escape to close, overlay-click to
        close, body scroll lock, focus restored to the trigger on close.
      </p>

      <button className="btn" onClick={() => setOpen(true)}>
        Open modal
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="Example dialog">
        <p>
          Try it: press <kbd>Esc</kbd>, click the dim area, or <kbd>Tab</kbd>
          through the buttons — focus stays trapped in here.
        </p>
        <div className="row">
          <button className="btn btn--ghost" onClick={() => setOpen(false)}>
            Cancel
          </button>
          <button className="btn" onClick={() => setOpen(false)}>
            Confirm
          </button>
        </div>
      </Modal>
    </div>
  );
}
