import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { createSelectMachine, normalize } from "../dist/index.js";

describe("[HARDENING] omniselect core P0/P1 verification", () => {
  test("P0.2: selectAll() on 5,000 items runs in < 50ms and scales linearly", () => {
    const run = (n: number): number => {
      const m = createSelectMachine<string>({
        rootId: "s",
        multiple: true,
        itemToKey: (v) => v,
        itemToString: (v) => v,
      });
      for (let i = 0; i < n; i += 1) {
        const key = `k${i}`;
        m.collection.register({ key, value: key, textValue: key });
      }
      const t0 = performance.now();
      m.selectAll();
      const dt = performance.now() - t0;
      assert.equal(m.selectedKeys().length, n);
      m.destroy();
      return dt;
    };

    run(200); // warmup
    const t5000 = run(5000);
    assert.ok(t5000 < 50, `selectAll(5000) took ${t5000.toFixed(1)} ms`);
    const t1000 = Math.max(run(1000), 1);
    const t10000 = run(10000);
    assert.ok(t10000 / t1000 < 15, `selectAll scaling ratio ${t10000 / t1000}`);
  });

  test("P1.3: registering 5,000 items while open coalesces hasVisible without O(N^2)", async () => {
    const m = createSelectMachine<string>({
      rootId: "s-open",
      defaultOpen: true,
      itemToKey: (v) => v,
      itemToString: (v) => v,
    });
    const t0 = performance.now();
    for (let i = 0; i < 5000; i += 1) {
      const key = `k${i}`;
      m.collection.register({ key, value: key, textValue: key });
    }
    await new Promise((r) => setTimeout(r, 0));
    const dt = performance.now() - t0;
    assert.equal(m.isOpen(), true);
    assert.ok(dt < 100, `5000 open registrations took ${dt.toFixed(1)} ms`);
    m.destroy();
  });

  test("P1.1: normalize() is locale-safe in SSR", () => {
    assert.equal(normalize("I\u0307STANBUL"), "istanbul");
    assert.equal(normalize("  Cafe\u0301  "), "cafe");
  });
});
