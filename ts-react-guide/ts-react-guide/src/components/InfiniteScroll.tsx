import { useCallback, useEffect, useRef, useState } from "react";

const PAGE_SIZE = 20;
const TOTAL = 100;

interface Page {
  items: number[];
  hasMore: boolean;
}

function fetchPage(page: number): Promise<Page> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = page * PAGE_SIZE;
      const items = Array.from({ length: PAGE_SIZE }, (_, i) => start + i + 1).filter(
        (n) => n <= TOTAL
      );
      resolve({ items, hasMore: start + PAGE_SIZE < TOTAL });
    }, 400);
  });
}

export default function InfiniteScroll() {
  const [items, setItems] = useState<number[]>([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinel = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(async () => {
    setLoading(true);
    const { items: next, hasMore: more } = await fetchPage(page);
    setItems((prev) => [...prev, ...next]);
    setHasMore(more);
    setPage((p) => p + 1);
    setLoading(false);
  }, [page]);

  useEffect(() => {
    if (!hasMore) return;
    const node = sentinel.current;
    if (!node) return;
    // IntersectionObserver callback entries are typed: IntersectionObserverEntry[]
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) loadMore();
      },
      { rootMargin: "120px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loading, loadMore]);

  return (
    <div>
      <ul className="list">
        {items.map((n) => (
          <li key={n} className="list__row">
            Item #{n}
          </li>
        ))}
      </ul>
      {loading && <p className="muted">Loading…</p>}
      {!hasMore && <p className="muted">— end of list —</p>}
      <div ref={sentinel} aria-hidden style={{ height: 1 }} />
    </div>
  );
}
