import { useCallback, useEffect, useRef, useState } from "react";

const PAGE_SIZE = 20;
const TOTAL = 120; // pretend the "server" has this many items

// Fake paged API with a small delay.
function fetchPage(page) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = page * PAGE_SIZE;
      const items = Array.from({ length: PAGE_SIZE }, (_, i) => start + i + 1).filter(
        (n) => n <= TOTAL
      );
      resolve({ items, hasMore: start + PAGE_SIZE < TOTAL });
    }, 500);
  });
}

export default function InfiniteScrollPage() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinel = useRef(null);

  const loadMore = useCallback(async () => {
    setLoading(true);
    const { items: next, hasMore: more } = await fetchPage(page);
    setItems((prev) => [...prev, ...next]);
    setHasMore(more);
    setPage((p) => p + 1);
    setLoading(false);
  }, [page]);

  // Observe a sentinel at the bottom; when it scrolls into view, load the next page.
  useEffect(() => {
    if (!hasMore) return;
    const node = sentinel.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) loadMore();
      },
      { rootMargin: "120px" } // start loading a bit before the end
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loading, loadMore]);

  return (
    <div className="page">
      <h1>Infinite Scroll</h1>
      <p className="muted">
        An <code>IntersectionObserver</code> watches a sentinel at the bottom of the
        list and loads the next page as it comes into view. Note the loading guard
        and the explicit end state.
      </p>

      <ul className="list">
        {items.map((n) => (
          <li key={n} className="list__row">
            Item #{n}
          </li>
        ))}
      </ul>

      {loading && <p className="muted">Loading…</p>}
      {!hasMore && <p className="muted">— end of list —</p>}
      {/* the sentinel: observed, not shown */}
      <div ref={sentinel} aria-hidden style={{ height: 1 }} />
    </div>
  );
}
