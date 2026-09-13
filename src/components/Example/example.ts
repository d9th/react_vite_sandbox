const example = (a: number, b: number) => {
  console.log("example was called.");
  return a + b;
};

type ResultExample = ReturnType<typeof example>;

export default example;
export type { ResultExample };
