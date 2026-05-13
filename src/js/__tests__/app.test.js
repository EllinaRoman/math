import { Magician, Daemon } from "../app.js";

describe("Magician", () => {
  test("атака без дурмана на 1 клетке", () => {
    const mag = new Magician(100, 1);
    expect(mag.attack).toEqual(100);
  });
  test("атака без дурмана на 5 клетке", () => {
    const mag = new Magician(100, 5);
    expect(mag.attack).toEqual(60);
  });
  test("атака с дурманом на 2 клетке", () => {
    const mag = new Magician(100, 2);
    mag.stoned = true;
    expect(mag.attack).toEqual(85);
  });
  test("узнаем, есть ли дурман", () => {
    const mag = new Magician(100, 2);
    expect(mag.stoned).toEqual(false);
  });
});

describe("Daemon", () => {
  test("атака без дурмана на 1 клетке", () => {
    const daemon = new Daemon(100, 1);
    expect(daemon.attack).toEqual(100);
  });
  test("атака без дурмана на 5 клетке", () => {
    const daemon = new Daemon(100, 5);
    expect(daemon.attack).toEqual(60);
  });
  test("атака с дурманом на 2 клетке", () => {
    const daemon = new Daemon(100, 2);
    daemon.stoned = true;
    expect(daemon.attack).toEqual(85);
  });
  test("узнаем, есть ли дурман", () => {
    const daemon = new Daemon(100, 2);
    expect(daemon.stoned).toEqual(false);
  });
});
