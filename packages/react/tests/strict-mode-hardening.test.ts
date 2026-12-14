import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { StrictMode, createElement as h } from "react";
import { Select } from "../dist/select/index.js";

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

test("[HARDENING] React StrictMode double-mount keeps SelectMachine alive and reactive", async () => {
  const view = render(
    h(
      StrictMode,
      null,
      h(
        Select.Root,
        { defaultOpen: true, portal: false },
        h(Select.Trigger, null, h(Select.Value, { placeholder: "Pick" })),
        h(
          Select.Popover,
          null,
          h(Select.Input),
          h(
            Select.List,
            null,
            h(Select.Item, { value: "apple" }, "Apple"),
            h(Select.Item, { value: "banana" }, "Banana"),
          ),
        ),
      ),
    ),
  );

  await new Promise((r) => setTimeout(r, 0));
  const input = view.container.querySelector<HTMLInputElement>('[data-part="input"]')!;
  assert.ok(input !== null);

  // P1.2: mousedown on inputInPopover must not be defaultPrevented
  const md = new window.MouseEvent("mousedown", { bubbles: true, cancelable: true });
  input.dispatchEvent(md);
  assert.equal(md.defaultPrevented, false);

  // P0.1: collection & machine remain alive after StrictMode simulated unmount
  fireEvent.click(view.getByText("Banana"));
  assert.equal(view.container.querySelector('[data-part="value"]')?.textContent, "Banana");
  view.unmount();
});
