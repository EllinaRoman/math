import {  } from "../app.js";

test("меняем настройки", () => {
  expect(s.setting).toEqual(
    new Map([
      ["theme", "light"],
      ["music", "trance"],
      ["difficulty", "easy"],
    ]),
  );
});