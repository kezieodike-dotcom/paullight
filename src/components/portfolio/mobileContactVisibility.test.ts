import assert from "node:assert/strict";
import test from "node:test";

import { shouldShowMobileContact } from "./mobileContactVisibility";

test("the mobile contact dock stays hidden at the top and appears after scrolling", () => {
  assert.equal(shouldShowMobileContact(0), false);
  assert.equal(shouldShowMobileContact(80), false);
  assert.equal(shouldShowMobileContact(81), true);
});
