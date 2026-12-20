import {
  castVoteSchema,
  confirmDisputeTransactionSchema,
  resolveDisputeSchema,
} from "../schemas/dispute";

const long = "x".repeat(2001);
const ok = "x".repeat(2000);

describe("dispute schema length caps (#1377)", () => {
  it("castVoteSchema rejects oversized reason, accepts valid", () => {
    expect(castVoteSchema.safeParse({ choice: "CLIENT", reason: long }).success).toBe(false);
    expect(castVoteSchema.safeParse({ choice: "CLIENT", reason: ok }).success).toBe(true);
  });

  it("confirmDisputeTransactionSchema rejects oversized reason", () => {
    const base = { hash: "h", type: "t", jobId: "j", onChainDisputeId: "1", respondentId: "r" };
    expect(confirmDisputeTransactionSchema.safeParse({ ...base, reason: long }).success).toBe(false);
    expect(confirmDisputeTransactionSchema.safeParse({ ...base, reason: ok }).success).toBe(true);
  });

  it("resolveDisputeSchema caps oversized notes and accepts a 2000-char note", () => {
    expect(resolveDisputeSchema.safeParse({ outcome: "CLIENT", notes: long }).success).toBe(false);
    expect(resolveDisputeSchema.safeParse({ outcome: "CLIENT", notes: ok }).success).toBe(true);
  });

  it("resolveDisputeSchema accepts only the fixed outcome codes", () => {
    for (const outcome of ["CLIENT", "FREELANCER", "SPLIT"]) {
      expect(resolveDisputeSchema.safeParse({ outcome }).success).toBe(true);
    }
    expect(resolveDisputeSchema.safeParse({ outcome: "Resolved in favor of client" }).success).toBe(false);
    expect(resolveDisputeSchema.safeParse({ outcome: "client" }).success).toBe(false);
    expect(resolveDisputeSchema.safeParse({ outcome: long }).success).toBe(false);
  });

  it("resolveDisputeSchema requires a code and treats notes as optional", () => {
    expect(resolveDisputeSchema.safeParse({}).success).toBe(false);
    expect(resolveDisputeSchema.safeParse({ outcome: "SPLIT", notes: "short" }).success).toBe(false);
    expect(resolveDisputeSchema.safeParse({ outcome: "SPLIT" }).success).toBe(true);
  });
});
