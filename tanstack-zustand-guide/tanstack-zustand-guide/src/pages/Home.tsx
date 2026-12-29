import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">
      <h1>TanStack Query + Zustand</h1>
      <p className="muted">
        The same products-and-cart app as the RTK repo, rebuilt with different
        tools so you can see the parallels. Teaching is in <code>TUTORIAL.md</code>{" "}
        and each file's comments.
      </p>
      <div className="card-grid">
        <Link to="/tanstack" className="card">
          <h3>TanStack Query</h3>
          <p className="muted">Server data: useQuery, useMutation, query keys, invalidation.</p>
        </Link>
        <Link to="/zustand" className="card">
          <h3>Zustand</h3>
          <p className="muted">Local state: one store, no boilerplate, selectors.</p>
        </Link>
        <Link to="/demo" className="card">
          <h3>Both together</h3>
          <p className="muted">Products (TanStack) + cart (Zustand) in one screen.</p>
        </Link>
      </div>
      <h3 style={{ marginTop: 28 }}>How these map to what you know</h3>
      <pre className="code">
{`RTK Query           ->  TanStack Query
  createApi/endpoint ->    useQuery / useMutation
  providesTags       ->    queryKey
  invalidatesTags    ->    queryClient.invalidateQueries(key)

Redux slice (local) ->  Zustand store
  reducers+dispatch  ->    functions inside create()
  useSelector        ->    useStore(selector)
  <Provider>         ->    (none needed)`}
      </pre>
    </div>
  );
}
