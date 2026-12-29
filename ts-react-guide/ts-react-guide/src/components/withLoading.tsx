import type { ComponentType } from "react";

/**
 * A typed Higher-Order Component (HOC): a function that takes a component and
 * returns a new component with extra behaviour.
 *
 * The typing pattern to remember:
 *  - `<P extends object>` captures the wrapped component's own props
 *  - `ComponentType<P>` is "any React component taking props P"
 *  - the returned component takes `P & { isLoading }` — the original props PLUS
 *    the one we inject — and strips `isLoading` before forwarding the rest.
 */
interface WithLoadingProps {
  isLoading: boolean;
}

export function withLoading<P extends object>(Wrapped: ComponentType<P>) {
  return function WithLoading(props: P & WithLoadingProps) {
    const { isLoading, ...rest } = props;
    if (isLoading) return <p className="muted">Loading…</p>;
    // `rest` is P here; the cast satisfies TS across the spread (a known HOC wrinkle)
    return <Wrapped {...(rest as P)} />;
  };
}
