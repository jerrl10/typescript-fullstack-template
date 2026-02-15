import { Resend } from "resend";
import config from "@/config";

const resend = new Resend(config.RESEND_API_KEY);

interface EmailOptions {
  from?: string;
  to: string;
  subject: string;
  html: string;
}

export async function send(options: EmailOptions) {
  return await resend.emails.send({
    from: options.from ?? "CG Premium <no-reply@email.cgpremium.se>",
    ...options
  });
}
