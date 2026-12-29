import { useState } from "react";
import Counter from "../components/Counter";

/**
 * Typing props, events, and state.
 */

// Props are just an interface. children/optional/callbacks all go here.
interface GreetingProps {
  name: string;
  excited?: boolean;
}
function Greeting({ name, excited = false }: GreetingProps) {
  return <p>Hello, {name}{excited ? "!" : "."}</p>;
}

export default function StatePage() {
  // useState infers from the initial value: `text` is string, setText typed.
  const [text, setText] = useState("");
  // When the initial value can't express the full type, annotate the generic:
  const [count, setCount] = useState<number | null>(null);

  // Event objects are typed — hover `e` in your editor to see the type.
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value);

  return (
    <div className="page">
      <h1>2 · Props, State &amp; Events</h1>

      <h3>Typed props</h3>
      <Greeting name={text || "stranger"} excited={text.length > 3} />
      <input
        className="input"
        placeholder="Type a name"
        value={text}
        onChange={onChange}
      />

      <h3 style={{ marginTop: 24 }}>Typed useState</h3>
      <p className="muted">count is <code>number | null</code>: {String(count)}</p>
      <div className="row">
        <button className="btn btn--sm" onClick={() => setCount((c) => (c ?? 0) + 1)}>
          increment
        </button>
        <button className="btn btn--sm btn--ghost" onClick={() => setCount(null)}>
          clear
        </button>
      </div>

      <h3 style={{ marginTop: 24 }}>useReducer with a discriminated union</h3>
      <p className="muted">See <code>src/components/Counter.tsx</code> — typed actions.</p>
      <Counter />
    </div>
  );
}
