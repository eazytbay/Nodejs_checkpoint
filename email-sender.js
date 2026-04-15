const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: "my email@gmail.com",
    pass: "my password"
  }
});

const mailOptions = {
  from: "myemail@gmail.com",
  to: "anotheremail@gmail.com",
  subject: "Test Email from Node.js",
  text: "Hello! This is a test email sent using Nodemailer."
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error("Error sending email:", error);
    return;
  }
  console.log("Email sent:", info.response);
});