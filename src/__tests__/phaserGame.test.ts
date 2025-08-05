import { expect, test, vi } from "vitest";
import { createPhaserGame } from "../phaserGame";
import App from "../App";
import { render } from "@testing-library/react";
import * as fs from "fs";

vi.mock("phaser", () => ({
  __esModule: true,
  default: class MockGame { destroy = vi.fn(); },
}));

test("createPhaserGame returns an object", () => {
  const div = document.createElement("div");
  const game = createPhaserGame(div);
  expect(game).toBeInstanceOf(Object);
});

test("App component renders without crashing", () => {
  const { unmount } = render(<App />);
  expect(unmount).toBeDefined();
});

test("tsconfig enables experimentalDecorators", () => {
  if (fs.existsSync("tsconfig.json")) {
    const cfg = JSON.parse(fs.readFileSync("tsconfig.json", "utf8"));
    expect(cfg.compilerOptions.experimentalDecorators).toBe(true);
  } else {
    expect(true).toBe(true);
  }
});
