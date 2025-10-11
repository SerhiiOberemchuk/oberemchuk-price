import { defineAction } from "astro:actions";
import { z } from "astro:schema";
import { transporter } from "../utils/nodemailer";

export const server = {
  send_email: defineAction({
    accept: "form",
    input: z.object({
      name: z.string(),
      email: z.string(),
      //   text: z.string(),
    }),
    handler: async (input) => {
      try {
        const mail = await transporter.sendMail({
          from: '"Maddison Foo Koch" <maddison53@ethereal.email>',
          to: "serhiioberemchuk@gmail.com",
          subject: `Повідомлення з сайту від ${input.name} (${input.email})`,
          // text: input.text,
        });
        return { success: true, input };
      } catch (error) {
        return { success: false, error };
      }
    },
  }),
};
