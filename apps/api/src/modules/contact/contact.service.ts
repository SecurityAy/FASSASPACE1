import type { ContactMessageInput } from "@fassa/shared";
import type { ApiConfig } from "../../config/env.js";

export class ContactEmailError extends Error {
  constructor(
    readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "ContactEmailError";
  }
}

export interface ContactEmailService {
  sendNotification(input: ContactMessageInput): Promise<void>;
}

export function createResendContactEmailService(config: ApiConfig): ContactEmailService {
  return {
    async sendNotification(input) {
      if (!config.RESEND_API_KEY) {
        throw new ContactEmailError(503, "Contact email notifications aren't configured yet.");
      }
      if (!config.RESEND_FROM_EMAIL) {
        throw new ContactEmailError(503, "A Resend sender address isn't configured yet.");
      }

      const message = [
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        input.matric_number ? `Matric number: ${input.matric_number}` : null,
        `Category: ${input.category}`,
        `Subject: ${input.subject}`,
        "",
        input.message,
      ]
        .filter((line): line is string => line !== null)
        .join("\n");

      let response: Response;
      try {
        response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${config.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: `FASSA Space <${config.RESEND_FROM_EMAIL}>`,
            to: [config.CONTACT_EMAIL_TO],
            reply_to: input.email,
            subject: `[FASSA Space] ${input.category}: ${input.subject}`,
            text: message,
          }),
        });
      } catch {
        throw new ContactEmailError(502, "The email service is temporarily unavailable.");
      }

      if (!response.ok) {
        throw new ContactEmailError(502, "The contact notification couldn't be sent.");
      }
    },
  };
}
