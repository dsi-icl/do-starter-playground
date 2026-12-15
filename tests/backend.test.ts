import { test, expect } from "bun:test";
import backend from "../server/index";
test("operator changes are confined to one wall and survive restart", () => {
  const invoke = (prev: Parameters<typeof backend>[0], ...items: unknown[]) =>
    backend(prev, {
      now: 100,
      commands: items.map((input) => ({ entry: "controller/Project", input })),
    } as Parameters<typeof backend>[1]);
  const a = invoke({}, "berlin", 11, "shuffle");
  expect(a.public).toMatchObject({ city: "berlin", zoom: 11, seed: 16807 });
  expect(invoke(a, "invalid", 19)).toEqual(a);
  expect(invoke({}).public.city).toBe("london");
});

import { cameraAt, initial, progress } from "../shared/timeline";
test("retargeting starts at the shared pose and a late panel recovers the reveal", () => {
  const command = (now: number, input: unknown) =>
    ({ now, commands: [{ entry: "controller/Project", input }] }) as Parameters<typeof backend>[1];
  const a = backend({}, command(500, "paris"));
  expect(cameraAt(a.public, 500)).toEqual(cameraAt(initial, 500));
  const b = backend(a, command(1100, "berlin"));
  expect(cameraAt(b.public, 1100)).toEqual(cameraAt(a.public, 1100));
  const c = backend(b, command(1200, "shuffle"));
  expect(progress(c.public, 2200)).toBe(0.5);
  expect(progress(c.public, 3200)).toBe(1);
  expect(cameraAt(c.public, 3200).longitude).toBe(13.405);
});
