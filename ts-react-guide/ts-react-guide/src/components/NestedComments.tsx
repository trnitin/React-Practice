import { useState } from "react";
import type { CommentNode } from "../types";

/**
 * Recursion with a RECURSIVE TYPE. `CommentNode` (in types.ts) contains
 * `replies: CommentNode[]`, referencing itself — TS is fine with that. The
 * Comment component renders itself for each reply.
 */
const INITIAL: CommentNode[] = [
  {
    id: 1,
    author: "Ana",
    text: "Root comment.",
    replies: [
      { id: 2, author: "Ben", text: "A reply.", replies: [] },
    ],
  },
];

let idSeq = 100;

// Immutable insert, typed end to end.
function addReply(nodes: CommentNode[], parentId: number, reply: CommentNode): CommentNode[] {
  return nodes.map((n) => {
    if (n.id === parentId) return { ...n, replies: [...n.replies, reply] };
    if (n.replies.length) return { ...n, replies: addReply(n.replies, parentId, reply) };
    return n;
  });
}

interface CommentProps {
  node: CommentNode;
  onReply: (parentId: number, reply: CommentNode) => void;
}

function Comment({ node, onReply }: CommentProps) {
  const [text, setText] = useState("");
  const [replying, setReplying] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onReply(node.id, { id: ++idSeq, author: "You", text: text.trim(), replies: [] });
    setText("");
    setReplying(false);
  };

  return (
    <div className="comment">
      <strong>{node.author}</strong>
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
      {node.replies.length > 0 && (
        <div className="comment__children">
          {node.replies.map((child) => (
            <Comment key={child.id} node={child} onReply={onReply} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function NestedComments() {
  const [tree, setTree] = useState<CommentNode[]>(INITIAL);
  const handleReply = (parentId: number, reply: CommentNode) =>
    setTree((prev) => addReply(prev, parentId, reply));

  return (
    <div className="comments">
      {tree.map((node) => (
        <Comment key={node.id} node={node} onReply={handleReply} />
      ))}
    </div>
  );
}
