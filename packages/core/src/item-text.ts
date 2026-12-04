function collectItemText(node: Node, out: string[]): void {
  if (node.nodeType === 3) {
    if (node.nodeValue) {
      out.push(node.nodeValue);
    }
    return;
  }
  if (node.nodeType !== 1) {
    return;
  }
  const el = node as Element;
  if (
    el.getAttribute("aria-hidden") === "true" ||
    el.getAttribute("data-part") === "item-indicator"
  ) {
    return;
  }
  for (let child = el.firstChild; child !== null; child = child.nextSibling) {
    collectItemText(child, out);
  }
}

/**
 * Plain label of an item element: its text without decorative parts
 * (`aria-hidden` descendants such as `Select.ItemIndicator`).
 */
export function getItemText(element: Element | null | undefined): string {
  if (!element) {
    return "";
  }
  if (element.firstElementChild === null) {
    return (element.textContent ?? "").replace(/\s+/g, " ").trim();
  }
  const out: string[] = [];
  for (let child = element.firstChild; child !== null; child = child.nextSibling) {
    collectItemText(child, out);
  }
  return out.join("").replace(/\s+/g, " ").trim();
}
