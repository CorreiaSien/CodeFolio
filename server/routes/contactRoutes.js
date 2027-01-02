
const express = require("express");
const router = express.Router();
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

router.post("/send", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        message: "Please fill in all fields."
      });
    }

    const result = await resend.emails.send({
      from: "CodeFolio <onboarding@resend.dev>",
      to: [process.env.EMAIL_USER],
      replyTo: email,
      subject: `CodeFolio Contact Message from ${name}`,
      text: message
    });

    if (result.error) {
      console.error("Resend Error:", result.error);

      return res.status(500).json({
        message: "Unable to send message."
      });
    }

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
