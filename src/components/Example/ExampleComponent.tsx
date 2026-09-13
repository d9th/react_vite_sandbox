import add, { type ResultExample } from "./example";

// lint確認用コンポーネント
const Example = () => {
  const result: ResultExample = add(1, 1);
  return <h1>{result}</h1>;
};

export default Example;
