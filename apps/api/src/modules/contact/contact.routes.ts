import type { FastifyInstance } from "fastify";
import { contactMailResponseSchema, contactMessageSchema } from "@fassa/shared";
import { ContactEmailError, type ContactEmailService } from "./contact.service.js";

export async function registerContactRoutes(app: FastifyInstance, service: ContactEmailService) {
  app.post(
    "/contact",
    { config: { rateLimit: { max: 5, timeWindow: "15 minutes" } } },
    async (request, reply) => {
      const parsed = contactMessageSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({ error: { message: "Please check the contact form and try again." } });
      }

      try {
        await service.sendNotification(parsed.data);
      } catch (error) {
        if (error instanceof ContactEmailError) throw error;
        throw new ContactEmailError(502, "The contact notification couldn't be sent.");
      }

      return reply.code(202).send(contactMailResponseSchema.parse({ accepted: true }));
    },
  );
}
