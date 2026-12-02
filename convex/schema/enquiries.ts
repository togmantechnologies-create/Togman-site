import { defineTable } from "convex/server";
import { v } from "convex/values";

export const SERVICE_OPTIONS = [
  "Digital Solutions",
  "IT Solutions & Infrastructure",
  "Business Systems & Consulting",
  "Products & Platforms",
  "Partnership",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "Not sure yet",
  "Under ₦500,000",
  "₦500,000–₦2,000,000",
  "₦2,000,000–₦5,000,000",
  "Above ₦5,000,000",
  "Prefer to discuss",
] as const;

export const serviceValidator = v.union(
  ...SERVICE_OPTIONS.map((s) => v.literal(s)),
);
export const budgetValidator = v.union(
  ...BUDGET_OPTIONS.map((b) => v.literal(b)),
);

export const enquiries = defineTable({
  fullName: v.string(),
  workEmail: v.string(),
  phone: v.optional(v.string()),
  organization: v.optional(v.string()),
  service: serviceValidator,
  budget: v.optional(budgetValidator),
  message: v.string(),
  consent: v.boolean(),
  submittedAt: v.string(),
}).index("by_email_and_submitted", ["workEmail", "submittedAt"]);
