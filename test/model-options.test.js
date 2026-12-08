import { test } from "node:test";
import assert from "node:assert/strict";
import { modelChoiceFields, modelChoiceStore } from "../dist/react/index.js";

test("a model choice stays usable when browser storage is unavailable and removal clears transport fields", () => {
  const key = "test:blocked-model-choice";
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    get() {
      throw new Error("blocked");
    },
  });
  try {
    const store = modelChoiceStore(key);
    assert.equal(store, modelChoiceStore(key), "one snapshot source for this page");
    let changes = 0;
    const unsubscribe = store.subscribe(() => changes++);
    store.write({
      own: { vendor: "example", key: "synthetic-only", model: "chosen" },
      pick: "free",
    });
    assert.deepEqual(modelChoiceFields(key), {
      own: { vendor: "example", key: "synthetic-only", model: "chosen" },
    });
    store.write({ own: null, pick: "free" });
    assert.deepEqual(modelChoiceFields(key), { prefer: "free" });
    store.write({ own: null, pick: "" });
    assert.deepEqual(modelChoiceFields(key), {});
    assert.equal(changes, 3);
    unsubscribe();
  } finally {
    if (descriptor) Object.defineProperty(globalThis, "localStorage", descriptor);
    else delete globalThis.localStorage;
  }
});
