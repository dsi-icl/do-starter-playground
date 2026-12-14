import { test, expect } from "bun:test";
import backend from "../server/index";
test("operator changes are confined to one wall and survive restart", () => {
  const invoke = (prev: Parameters<typeof backend>[0], ...items: unknown[]) =>
    backend(prev, {
      commands: items.map((input) => ({ entry: "controller/Project", input })),
    } as Parameters<typeof backend>[1]);
  const a = invoke({}, "berlin", 11, "shuffle");
  expect(a.public).toEqual({ city: "berlin", zoom: 11, seed: 16807 });
  expect(invoke(a, "invalid", 19)).toEqual(a);
  expect(invoke({}).public.city).toBe("london");
});
