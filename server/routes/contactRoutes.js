
const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

router.post("/send", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        message: "Please fill in all fields."
      });
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `CodeFolio Contact Message from ${name}`,
      text: message
    });

    res.status(200).json({
      message: "Message sent successfully!"
    });

  } catch (error) {
    console.error("Email Error:", error.message);

    res.status(500).json({
      message: "Unable to send message. Please try again."
    });
  }
});

module.exports = router;
