import assert from "node:assert/strict";
import test from "node:test";

import { shouldShowNavigation } from "./navigationVisibility";

test("navigation stays visible at the top, hides going down, and returns going up", () => {
  assert.equal(shouldShowNavigation(12, 0, false), true);
  assert.equal(shouldShowNavigation(120, 90, true), false);
  assert.equal(shouldShowNavigation(90, 120, false), true);
  assert.equal(shouldShowNavigation(122, 120, true), true);
});
