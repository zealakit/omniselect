<script lang="ts">
  import { Select } from "../../dist/select/index.js";

  let { portal = false }: { portal?: boolean | string | Element | null } = $props();
  const items = Array.from({ length: 30 }, (_, i) => `item-${i}`);
</script>

<Select.Root {portal} defaultOpen={true}>
  <Select.Trigger><Select.Value placeholder="Pick" /></Select.Trigger>
  <Select.Popover>
    <Select.List>
      {#each items as item (item)}
        <Select.Item value={item}>{item}</Select.Item>
      {/each}
    </Select.List>
  </Select.Popover>
</Select.Root>
