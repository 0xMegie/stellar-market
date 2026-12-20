import { usableId } from "@/utils/ids";

describe("usableId", () => {
  it("returns real identifiers unchanged", () => {
    expect(usableId("job-42")).toBe("job-42");
    expect(usableId(7)).toBe("7");
  });

  it.each([null, undefined, "", "   ", "null", "undefined", NaN, Infinity, {}])(
    "rejects %p",
    (value) => {
      expect(usableId(value)).toBeNull();
    },
  );
});
