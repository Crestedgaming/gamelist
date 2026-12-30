import {expect, test} from "vitest";
import { formToGame } from "../src/utils/formToGame";

const form = {
  title: "Zelda",
  platform: "Switch",
  status: "want",
  rating: "4",
  coverUrl: "https://example.com/zelda.jpg",
  notes: "Great game",
};

test("converts rating to a number", () => {
  expect(formToGame(form).rating).toBe(4);
});

test("turns an empty rating into null", () => {
  expect(formToGame({ ...form, rating: "" }).rating).toBeNull();
});

test("empty coverUrl becomes null", () => {
  expect(formToGame({ ...form, coverUrl: "" }).coverUrl).toBeNull();
});

test("empty notes becomes null", () => {
  expect(formToGame({ ...form, notes: "" }).notes).toBeNull();
});

test("throws if rating is not a number", () => {
  expect(() => formToGame({ ...form, rating: "abc" })).toThrow("Invalid rating");
});

test("throws if rating is above 5", () => {
  expect(() => formToGame({ ...form, rating: "10" })).toThrow("Invalid rating");
});