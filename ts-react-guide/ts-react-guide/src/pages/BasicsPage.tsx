/**
 * TS BASICS — the fundamentals, as runnable code. Read the comments; the page
 * just renders a few results so you can see the values. No React types yet.
 */

// 1) Annotations. TS infers most things; annotate when it can't or for clarity.
const appName: string = "TS Guide";
const version = 1; // inferred as number — no annotation needed

// 2) interface vs type. Both describe object shapes.
//    - `interface` is extendable/mergeable; good for object/component props.
//    - `type` also does unions, tuples, primitives — more flexible.
interface User {
  id: number;
  name: string;
  admin?: boolean; // optional
}
type ID = string | number; // union — a type alias can do this; interface can't

// 3) Union of string literals — a fixed set of allowed values.
type Status = "idle" | "loading" | "success" | "error";
const current: Status = "idle";

// 4) Generics — a function that works for any type while keeping it.
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
const firstNum = first([10, 20, 30]); // number | undefined
const firstStr = first(["a", "b"]); // string | undefined

// 5) Utility types — transform existing types instead of rewriting them.
type PartialUser = Partial<User>; // all fields optional
type NameOnly = Pick<User, "name">; // just { name: string }
type NoId = Omit<User, "id">; // User without id
type UserMap = Record<ID, User>; // { [key]: User }

const sample: User = { id: 1, name: "Ana" };
const patch: PartialUser = { name: "Ana B." }; // valid — all optional

export default function BasicsPage() {
  return (
    <div className="page">
      <h1>1 · TypeScript Basics</h1>
      <p className="muted">
        Open <code>src/pages/BasicsPage.tsx</code> — the lesson is in the comments.
        These are the rendered results of the examples:
      </p>
      <pre className="code">
        {`appName: ${appName} (v${version})
status: ${current}
first([10,20,30]) -> ${firstNum}
first(["a","b"]) -> ${firstStr}
patched user: ${JSON.stringify({ ...sample, ...patch })}`}
      </pre>
      <p className="muted">
        Covered: annotations &amp; inference, <code>interface</code> vs{" "}
        <code>type</code>, union literals, generics, and the utility types{" "}
        <code>Partial / Pick / Omit / Record</code>.
      </p>
    </div>
  );
}
