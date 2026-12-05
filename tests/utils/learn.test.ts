import { describe, it, expect } from "vitest";
import { renderLearnContent } from "../../src/utils/learn.js";

describe("renderLearnContent", () => {
  it("renders markdown as terminal text, not HTML", () => {
    const result = renderLearnContent(
      "# Connect Wallet\n\nUse **wagmi** to connect.\n\n- step one\n",
    );
    expect(result).toContain("Connect Wallet");
    expect(result).toContain("wagmi");
    expect(result).toContain("step one");
    expect(result).not.toMatch(/<\/?(h1|p|strong|ul|li)>/);
  });
});
