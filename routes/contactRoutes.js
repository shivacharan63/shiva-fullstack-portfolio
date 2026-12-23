
const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

// Gmail email configuration
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Contact form route
router.post("/", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                message: "Please fill in all fields"
            });
        }

        // Save message in MongoDB
        const newContact = new Contact({
            name,
            email,
            message
        });

        await newContact.save();

        // Send email notification without blocking response
        transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: "New Portfolio Contact Message",
            text: `
New message received from your portfolio!

Name: ${name}
Email: ${email}

Message:
${message}
            `
        }).then(() => {
            console.log("Email notification sent successfully!");
        }).catch((emailError) => {
            console.error("Email sending failed:", emailError.message);
        });

        // Send success response immediately
        res.status(201).json({
            message: "Message saved successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
