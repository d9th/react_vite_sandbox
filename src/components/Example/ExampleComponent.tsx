import { useState } from "react";

const Example = () => {
  const [count, setCount] = useState(0);
  const handleIncrement = () => setCount((count) => count + 1);
  return (
    <>
      <h1>Example Component</h1>
      <div>{count}</div>
      <button type="button" onClick={handleIncrement}>
        Add
      </button>
    </>
  );
};

export default Example;
