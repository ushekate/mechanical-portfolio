import nodemailer from "nodemailer";
import {
  adminEmailTemplate,
  userAutoReplyTemplate,
} from "./emailTemplates";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendAdminEmail(data) {
  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO,
    replyTo: data.email,
    subject: "New Contact Message",
    html: adminEmailTemplate(data),
  });
}

export async function sendAutoReply(data) {
  await transporter.sendMail({
    from: `"Unnati Shekate" <${process.env.EMAIL_USER}>`,
    to: data.email, // 👈 USER EMAIL
    subject: "Thanks for contacting me",
    html: userAutoReplyTemplate(data),
  });
}










// import nodemailer from "nodemailer";

// export async function sendEmail({ name, email, message }) {
//   const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });

//   await transporter.sendMail({
//     from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`, // MUST be your Gmail
//     to: process.env.EMAIL_TO, // shekateunnati@gmail.com
//     replyTo: email, // 👈 USER EMAIL (VERY IMPORTANT)
//     subject: "New Contact Message from Portfolio",
//     html: `
//       <h3>New Contact Message</h3>
//       <p><strong>Name:</strong> ${name}</p>
//       <p><strong>Email:</strong> ${email}</p>
//       <p><strong>Message:</strong></p>
//       <p>${message}</p>
//     `,
//   });
// }
