import assert from "node:assert/strict";
import { after, test } from "node:test";
import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { Select } from "../dist/select/index.js";

const mounted: VueWrapper[] = [];
after(() => {
  for (const wrapper of mounted) {
    try {
      wrapper.unmount();
    } catch {}
  }
});

const settle = async () => {
  await nextTick();
  await new Promise((resolve) => setTimeout(resolve, 0));
  await nextTick();
};

test("[TEST-OS-02] Vue SelectItemIndicator does not re-render on ArrowDown highlight move", async () => {
  const COUNT = 50;
  let indicatorRenders = 0;

  const IndicatorProbe = defineComponent({
    props: { value: { type: String, required: true } },
    setup(props) {
      return () => {
        indicatorRenders += 1;
        return h(
          Select.ItemIndicator as never,
          { forceMount: true },
          { default: () => `check-${props.value}` },
        );
      };
    },
  });

  const App = defineComponent({
    render() {
      return h(
        Select.Root as never,
        { portal: false, defaultValue: "item-0" },
        {
          default: () => [
            h(Select.Control, null, {
              default: () => [h(Select.Trigger, null, { default: () => h(Select.Value) })],
            }),
            h(Select.Popover, null, {
              default: () => [
                h(Select.List, null, {
                  default: () =>
                    Array.from({ length: COUNT }, (_, i) =>
                      h(
                        Select.Item as never,
                        { key: i, value: `item-${i}` },
                        {
                          default: () => [`Item ${i}`, h(IndicatorProbe, { value: `item-${i}` })],
                        },
                      ),
                    ),
                }),
              ],
            }),
          ],
        },
      );
    },
  });

  const wrapper = mount(App, { attachTo: document.body });
  mounted.push(wrapper);
  await settle();

  const trigger = wrapper.element.querySelector("[data-part=trigger]") as HTMLElement;
  trigger.click();
  await settle();

  indicatorRenders = 0;
  trigger.dispatchEvent(
    new window.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }),
  );
  await settle();
  trigger.dispatchEvent(
    new window.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }),
  );
  await settle();

  assert.equal(indicatorRenders, 0, "ItemIndicator should not re-render on highlight moves");
});
