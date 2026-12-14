import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import { createSelect } from "../dist/select/index.js";

const cleanups: Array<() => void> = [];

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) cleanup();
  document.body.innerHTML = "";
});

describe("[HARDENING] omniselect vanilla P0/P1 verification", () => {
  test("P0.3 & P1.3: registering 500 items coalesces renders & destroy removes live-region", async () => {
    const root = document.createElement("div");
    root.innerHTML = `
      <button data-part="trigger"><span data-part="value"></span></button>
      <div data-part="popover">
        <div data-part="list"></div>
      </div>
    `;
    document.body.append(root);
    const list = root.querySelector<HTMLElement>('[data-part="list"]')!;
    for (let i = 0; i < 500; i += 1) {
      const item = document.createElement("div");
      item.setAttribute("data-part", "item");
      item.dataset.value = `item-${i}`;
      item.textContent = `Item ${i}`;
      list.append(item);
    }

    let queryCalls = 0;
    const origQsa = list.querySelectorAll.bind(list);
    list.querySelectorAll = ((selector: string) => {
      if (selector === '[data-part="item"]') queryCalls += 1;
      return origQsa(selector);
    }) as typeof list.querySelectorAll;

    const select = createSelect(root);
    cleanups.push(() => select.destroy());
    await new Promise((r) => setTimeout(r, 0));

    // Initial registerItems (1) + initial render (1) + at most 1 coalesced render (< 10 vs 500+)
    assert.ok(
      queryCalls < 10,
      `Expected coalesced render, got ${queryCalls} querySelectorAll scans`,
    );
    assert.ok(root.querySelector('[data-part="live-region"]') !== null);

    select.destroy();
    assert.equal(
      root.querySelector('[data-part="live-region"]'),
      null,
      "live-region removed on destroy",
    );
  });

  test("P1.2: mousedown on inputInPopover does not preventDefault", () => {
    const root = document.createElement("div");
    root.innerHTML = `
      <button data-part="trigger"><span data-part="value"></span></button>
      <div data-part="popover">
        <input data-part="input" />
        <div data-part="list">
          <div data-part="item" data-value="a">A</div>
        </div>
      </div>
    `;
    document.body.append(root);
    const select = createSelect(root, { defaultOpen: true });
    cleanups.push(() => select.destroy());

    const input = document.body.querySelector<HTMLInputElement>('[data-part="input"]')!;
    const evt = new window.MouseEvent("mousedown", { bubbles: true, cancelable: true });
    input.dispatchEvent(evt);
    assert.equal(evt.defaultPrevented, false, "inputInPopover mousedown must not be prevented");
  });
});
