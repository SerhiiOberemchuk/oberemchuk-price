import { getSecret } from "astro:env/server";
import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "serhiioberemchuk@gmail.com",
    pass: getSecret("GMAIL_PRIVATE_KEY"),
  },
});
