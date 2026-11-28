import { describe, it, expect } from "vitest";
import { enquirySchema } from "@/lib/enquiry-schema";

const base = { enquiry_type: "construction", full_name: "Ravi Kumar", mobile: "+91 98765 43210", message: "Need a quote" };

describe("enquiry form rules", () => {
  it("accepts a valid enquiry without email", () => {
    expect(enquirySchema.safeParse(base).success).toBe(true);
  });
  it("rejects a missing mobile number", () => {
    expect(enquirySchema.safeParse({ ...base, mobile: "" }).success).toBe(false);
  });
  it("rejects an invalid email when given", () => {
    expect(enquirySchema.safeParse({ ...base, email: "nope" }).success).toBe(false);
  });
  it("requires an enquiry type", () => {
    expect(enquirySchema.safeParse({ ...base, enquiry_type: "" }).success).toBe(false);
  });
});
