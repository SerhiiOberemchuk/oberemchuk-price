import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "serhiioberemchuk@gmail.com",
    pass: import.meta.env.GMAIL_PRIVATE_KEY,
  },
});
