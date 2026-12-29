import { useState } from "react";
import Modal from "../components/Modal";
import Tabs from "../components/Tabs";
import Accordion from "../components/Accordion";
import StarRating from "../components/StarRating";
import Stopwatch from "../components/Stopwatch";
import NestedComments from "../components/NestedComments";
import InfiniteScroll from "../components/InfiniteScroll";
import ControlledForm from "../components/ControlledForm";
import { useToast } from "../context/ToastContext";

export default function ComponentsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const toast = useToast();

  return (
    <div className="page">
      <h1>4 · UI Components (all typed)</h1>
      <p className="muted">
        Every component we built earlier, re-typed. Each file carries the TS notes.
      </p>

      <section className="demo">
        <h3>Modal</h3>
        <button className="btn btn--sm" onClick={() => setModalOpen(true)}>
          Open modal
        </button>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Typed dialog">
          <p>Typed props, typed ref, typed keyboard events.</p>
        </Modal>
      </section>

      <section className="demo">
        <h3>Tabs</h3>
        <Tabs
          items={[
            { label: "One", content: <p>First panel.</p> },
            { label: "Two", content: <p>Second panel.</p> },
          ]}
        />
      </section>

      <section className="demo">
        <h3>Accordion</h3>
        <Accordion
          allowMultiple
          items={[
            { title: "Section A", content: <p>Body A.</p> },
            { title: "Section B", content: <p>Body B.</p> },
          ]}
        />
      </section>

      <section className="demo">
        <h3>Star Rating</h3>
        <StarRating value={rating} onChange={setRating} />
        <p className="muted">Selected: {rating || "none"}</p>
      </section>

      <section className="demo">
        <h3>Stopwatch (typed timer id)</h3>
        <Stopwatch />
      </section>

      <section className="demo">
        <h3>Toast (typed context)</h3>
        <div className="row">
          <button className="btn btn--sm" onClick={() => toast.success("Saved")}>
            success
          </button>
          <button className="btn btn--sm btn--ghost" onClick={() => toast.info("FYI")}>
            info
          </button>
          <button className="btn btn--sm btn--ghost" onClick={() => toast.error("Oops")}>
            error
          </button>
        </div>
      </section>

      <section className="demo">
        <h3>Controlled Form (typed validation)</h3>
        <ControlledForm />
      </section>

      <section className="demo">
        <h3>Nested Comments (recursive type)</h3>
        <NestedComments />
      </section>

      <section className="demo">
        <h3>Infinite Scroll</h3>
        <InfiniteScroll />
      </section>
    </div>
  );
}
