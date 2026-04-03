import nodemailer from "nodemailer";

var transport = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: "d85bcdda97e2fa",
    pass: "49a52445d20445",
  },
});

const sendEmail = async ({ to, subject, text }) => {
  await transport.sendMail({
    from: "noreply@bigdeal.com",
    to,
    subject,
    text,
  });
};

export default sendEmail;
