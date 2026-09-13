import { expect, test } from "vitest";
import { render } from "vitest-browser-react";

import Example from "./ExampleComponent";

test("example render test", async () => {
  const screen = await render(<Example />);
  const heading = screen.getByRole("heading", { level: 1 });
  await expect.element(heading).toBeInTheDocument();
  await expect.element(heading).toHaveTextContent("2");
});
