import { describe, expect, it } from "vitest";
import { QUIZ_URL } from "@/lib/links";

describe("Quiz destination", () => {
  it("opens the Genius Detox quiz", () => {
    expect(QUIZ_URL).toBe("https://www.thegeniusdetox.com/quiz");
  });
});