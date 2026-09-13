import add, { type ResultExample } from "./example";

const Example = () => {
  const result: ResultExample = add(1, 1);
  return <h1>{result}</h1>;
};

export default Example;
