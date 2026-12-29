import { useContext } from "react";
import { UserContext } from "./contextRoot";
function Component3() {
  const user = useContext(UserContext);

  return (
    <>
      <h1>Component 3</h1>
      <h2>{`Hello ${user.name} again!`}</h2>
    </>
  );
}

export default Component3;
