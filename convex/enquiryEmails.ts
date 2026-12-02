"use node";

import escapeHtml from "escape-html";
import { Hercules } from "@usehercules/sdk";
import { v } from "convex/values";
import { internalAction } from "./_generated/server";
import { budgetValidator, serviceValidator } from "./schema/enquiries";

// Inbox that receives every enquiry / discovery-call request.
const INBOX = "togmantechnologies@gmail.com";
// Must be a sender verified in the Email tab.
const SENDER = "Togman Website <togmantechnologies@gmail.com>";

export const notifyInbox = internalAction({
  args: {
    fullName: v.string(),
    workEmail: v.string(),
    phone: v.optional(v.string()),
    organization: v.optional(v.string()),
    service: serviceValidator,
    budget: v.optional(budgetValidator),
    message: v.string(),
    submittedAt: v.string(),
  },
  handler: async (_ctx, args) => {
    const hercules = new Hercules({
      apiKey: process.env.HERCULES_API_KEY,
      apiVersion: "2025-12-09",
    });

    const rows: Array<[string, string]> = [
      ["Name", args.fullName],
      ["Email", args.workEmail],
      ["Phone", args.phone ?? "Not provided"],
      ["Organisation", args.organization ?? "Not provided"],
      ["Service of interest", args.service],
      ["Budget", args.budget ?? "Not provided"],
      ["Submitted (UTC)", args.submittedAt],
    ];

    const htmlRows = rows
      .map(
        ([label, value]) =>
          `<tr><td style="padding:6px 12px;color:#666;font-weight:600;vertical-align:top">${escapeHtml(label)}</td><td style="padding:6px 12px">${escapeHtml(value)}</td></tr>`,
      )
      .join("");

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:640px">
        <h2 style="color:#F26A1B;margin:0 0 12px">New website enquiry / discovery call request</h2>
        <table style="border-collapse:collapse;width:100%;font-size:14px">${htmlRows}</table>
        <h3 style="margin:20px 0 8px">Message</h3>
        <p style="white-space:pre-wrap;font-size:14px;line-height:1.5">${escapeHtml(args.message)}</p>
        <p style="color:#999;font-size:12px;margin-top:24px">Reply to this email to respond directly to ${escapeHtml(args.fullName)}.</p>
      </div>`;

    const text = [
      "New website enquiry / discovery call request",
      "",
      ...rows.map(([label, value]) => `${label}: ${value}`),
      "",
      "Message:",
      args.message,
    ].join("\n");

    await hercules.email.send({
      from: SENDER,
      to: INBOX,
      reply_to: args.workEmail,
      subject: `New enquiry: ${args.service} — ${args.fullName}`,
      html,
      text,
    });
    return null;
  },
});
