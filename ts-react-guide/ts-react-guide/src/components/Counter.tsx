import { useReducer } from "react";

/**
 * useReducer with a DISCRIMINATED UNION of actions — the typed-reducer pattern
 * every interview asks about.
 *
 * Each action has a `type` literal; TS narrows `action` inside each case, so
 * `action.payload` only exists on the action that actually has it. Add a new
 * action type and forget to handle it? TS flags it.
 */
interface State {
  count: number;
}

type Action =
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "setBy"; payload: number } // only this one carries a payload
  | { type: "reset" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "setBy":
      return { count: state.count + action.payload }; // payload is known: number
    case "reset":
      return { count: 0 };
  }
}

export default function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <div className="clock">{state.count}</div>
      <div className="row">
        <button className="btn" onClick={() => dispatch({ type: "increment" })}>
          +1
        </button>
        <button className="btn btn--ghost" onClick={() => dispatch({ type: "decrement" })}>
          −1
        </button>
        <button className="btn btn--ghost" onClick={() => dispatch({ type: "setBy", payload: 5 })}>
          +5
        </button>
        <button className="btn btn--ghost" onClick={() => dispatch({ type: "reset" })}>
          Reset
        </button>
      </div>
    </div>
  );
}
