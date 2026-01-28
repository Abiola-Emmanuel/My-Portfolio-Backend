import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendCollaborationEmails = async ({ name, email, projectName, projectDescription }) => {
  try {

    // Email to myself
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New collaboration request from ${name}`,
      text: `You received a new collaboration request from your portfolio contact form.

      Name: ${name}
      Email: ${email}

      Project Name:
      ${projectName}

      Project Description:
      ${projectDescription}
      `
    });

    // Reply to the user

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Thanks for reaching out, ${name}`,
      text: `Hi ${name},

      Thanks for reaching out about your project "${projectName}".
      I’ve received your collaboration request and I’ll get back to you within 48 hours.

    — Emmanuel
      `
    });
  } catch (err) {
    console.error("Error sending emails:", err);
    throw err;
  }
}