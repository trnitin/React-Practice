import { useState } from "react";

/**
 * Nested comments — the classic recursion round.
 *  - Comment renders its children by rendering <Comment> again (recursion).
 *  - Adding a reply walks the tree by id and returns a NEW tree (immutable update).
 *  - Each node can collapse its subtree.
 */
const INITIAL = [
  {
    id: 1,
    author: "Ana",
    text: "This is the root comment.",
    replies: [
      {
        id: 2,
        author: "Ben",
        text: "A reply to Ana.",
        replies: [{ id: 3, author: "Cara", text: "A reply to Ben.", replies: [] }],
      },
      { id: 4, author: "Dev", text: "Another reply to Ana.", replies: [] },
    ],
  },
];

let idSeq = 100;

// Immutable insert: return a new tree with `reply` added under node `parentId`.
function addReply(nodes, parentId, reply) {
  return nodes.map((n) => {
    if (n.id === parentId) return { ...n, replies: [...n.replies, reply] };
    if (n.replies.length) return { ...n, replies: addReply(n.replies, parentId, reply) };
    return n;
  });
}

function Comment({ node, onReply }) {
  const [collapsed, setCollapsed] = useState(false);
  const [replying, setReplying] = useState(false);
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onReply(node.id, {
      id: ++idSeq,
      author: "You",
      text: text.trim(),
      replies: [],
    });
    setText("");
    setReplying(false);
  };

  return (
    <div className="comment">
      <div className="comment__head">
        <strong>{node.author}</strong>
        {node.replies.length > 0 && (
          <button className="link-btn" onClick={() => setCollapsed((c) => !c)}>
            {collapsed ? `[+] ${node.replies.length}` : "[–]"}
          </button>
        )}
      </div>
      <p className="comment__text">{node.text}</p>
      <button className="link-btn" onClick={() => setReplying((r) => !r)}>
        reply
      </button>

      {replying && (
        <form className="comment__form" onSubmit={submit}>
          <input
            className="input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a reply…"
            autoFocus
          />
          <button className="btn btn--sm">Post</button>
        </form>
      )}

      {!collapsed && node.replies.length > 0 && (
        <div className="comment__children">
          {node.replies.map((child) => (
            <Comment key={child.id} node={child} onReply={onReply} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function NestedCommentsPage() {
  const [tree, setTree] = useState(INITIAL);
  const handleReply = (parentId, reply) =>
    setTree((prev) => addReply(prev, parentId, reply));

  return (
    <div className="page">
      <h1>Nested Comments</h1>
      <p className="muted">
        Recursive rendering, collapse per node, and an immutable tree update that
        walks by id to insert a reply. Try replying at any depth.
      </p>
      <div className="comments">
        {tree.map((node) => (
          <Comment key={node.id} node={node} onReply={handleReply} />
        ))}
      </div>
    </div>
  );
}
