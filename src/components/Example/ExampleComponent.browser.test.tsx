import { expect, test } from "vitest";
import { render } from "vitest-browser-react";

import Example from "./ExampleComponent";

test("example render test", async () => {
  const screen = await render(<Example />);
  const heading = screen.getByRole("heading", { level: 1 });
  const button = screen.getByRole("button", {
    name: "Add",
  });

  const count = screen.getByText("0");

  await expect.element(heading).toBeInTheDocument();
  await expect.element(heading).toHaveTextContent("Example Component");
  await expect.element(count).toBeInTheDocument();
  await expect.element(button).toBeInTheDocument();

  await button.click();
  await expect.element(screen.getByText("1")).toBeInTheDocument();
});
