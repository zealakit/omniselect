/**
 * Public attachment/layout helpers (`@zealakit/omniselect/attach`).
 *
 * Re-exports `availableHeight` from the private `src/dom/` module so adapters
 * can import it through the package's public export map without exposing `src/dom/`.
 */
export { availableHeight } from "../dom/available-height.js";
