import React, { useState } from "react";

// Define the shape of the props we'll be injecting into the wrapped component.
export interface InjectedProps {
  count: number;
  handleCount: () => void;
}

// Use a generic type TProps that must extend our InjectedProps.
// This tells TypeScript that any component wrapped by this HOC must be able
// to accept these props, in addition to its own.
const HOC = <TProps extends InjectedProps>(
  WrappedComponent: React.ComponentType<TProps>
) => {
  // Return a new functional component.
  const NewComp = (props: Omit<TProps, keyof InjectedProps>) => {
    const [count, setCount] = useState(0);

    const handleCount = () => {
      setCount((prevCount) => prevCount + 1);
    };

    // Cast the props to the correct type to satisfy TypeScript.
    // const newProps = {
    //   ...props,
    //   count,
    //   handleCount,
    // } as TProps;

    // return <WrappedComponent {...newProps} />;
    return (
      <WrappedComponent
        {...(props as TProps)}
        count={count}
        handleCount={handleCount}
      />
    );
  };

  return NewComp;
};

export default HOC;
