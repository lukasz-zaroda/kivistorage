import {
  isKeyValueStorage,
  KeyValueStorageSymbol,
} from "../src/types/KeyValueStorage";

describe("isKeyValueStorage", () => {
  it("returns true for objects with KeyValueStorageSymbol set to true", () => {
    const obj = { [KeyValueStorageSymbol]: true };
    expect(isKeyValueStorage(obj)).toBe(true);
  });

  it("returns false for objects without the symbol", () => {
    expect(isKeyValueStorage({})).toBe(false);
  });

  it("returns false for objects where the symbol is not true", () => {
    expect(isKeyValueStorage({ [KeyValueStorageSymbol]: false })).toBe(false);
  });

  it("returns false for null", () => {
    expect(isKeyValueStorage(null)).toBe(false);
  });

  it("returns false for non-object primitives", () => {
    expect(isKeyValueStorage(undefined)).toBe(false);
    expect(isKeyValueStorage(42)).toBe(false);
    expect(isKeyValueStorage("string")).toBe(false);
    expect(isKeyValueStorage(true)).toBe(false);
  });
});
