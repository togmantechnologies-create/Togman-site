import { ConvexError, v } from "convex/values";
import { mutation } from "./_generated/server";
import { internal } from "./_generated/api";
import { budgetValidator, serviceValidator } from "./schema/enquiries";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Basic spam protection: limit repeat submissions from the same email.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
// Submissions faster than this are almost certainly bots.
const MIN_FILL_MS = 3000;

function clean(value: string | undefined, max: number): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed.slice(0, max) : undefined;
}

export const submit = mutation({
  args: {
    fullName: v.string(),
    workEmail: v.string(),
    phone: v.optional(v.string()),
    organization: v.optional(v.string()),
    service: serviceValidator,
    budget: v.optional(budgetValidator),
    message: v.string(),
    consent: v.boolean(),
    // Honeypot field: real visitors never fill it in.
    website: v.optional(v.string()),
    elapsedMs: v.number(),
  },
  handler: async (ctx, args) => {
    const fullName = clean(args.fullName, 120);
    const workEmail = clean(args.workEmail, 200)?.toLowerCase();
    const message = clean(args.message, 5000);

    if (!fullName || !workEmail || !message || !EMAIL_RE.test(workEmail)) {
      throw new ConvexError({
        code: "BAD_REQUEST",
        message: "Please complete all required fields.",
      });
    }
    if (!args.consent) {
      throw new ConvexError({
        code: "BAD_REQUEST",
        message: "Consent is required to submit this enquiry.",
      });
    }
    if (args.website || args.elapsedMs < MIN_FILL_MS) {
      throw new ConvexError({
        code: "BAD_REQUEST",
        message: "Your submission could not be verified.",
      });
    }

    const since = new Date(Date.now() - RATE_WINDOW_MS).toISOString();
    const recent = await ctx.db
      .query("enquiries")
      .withIndex("by_email_and_submitted", (q) =>
        q.eq("workEmail", workEmail).gte("submittedAt", since),
      )
      .take(MAX_PER_WINDOW);
    if (recent.length >= MAX_PER_WINDOW) {
      throw new ConvexError({
        code: "CONFLICT",
        message: "Too many enquiries. Please wait a few minutes and try again.",
      });
    }

    const enquiry = {
      fullName,
      workEmail,
      phone: clean(args.phone, 40),
      organization: clean(args.organization, 160),
      service: args.service,
      budget: args.budget,
      message,
      submittedAt: new Date().toISOString(),
    };
    await ctx.db.insert("enquiries", { ...enquiry, consent: true });
    // Forward the request to the company inbox in the background.
    await ctx.scheduler.runAfter(0, internal.enquiryEmails.notifyInbox, enquiry);
    return null;
  },
});
