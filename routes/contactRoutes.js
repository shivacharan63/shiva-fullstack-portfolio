
const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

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

        // Send email using Brevo API
        fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                "accept": "application/json",
                "api-key": process.env.BREVO_API_KEY,
                "content-type": "application/json"
            },
            body: JSON.stringify({
                sender: {
                    name: "Shiva Charan Portfolio",
                    email: "bshivacharan63@gmail.com"
                },
                to: [
                    {
                        email: "bshivacharan63@gmail.com"
                    }
                ],
                replyTo: {
                    email: email
                },
                subject: "New Portfolio Contact Message",
                textContent: `
New message received from your portfolio!

Name: ${name}
Email: ${email}

Message:
${message}
                `
            })
        }).then(async (response) => {
            if (!response.ok) {
                throw new Error(await response.text());
            }

            console.log("Brevo email sent successfully!");
        }).catch((error) => {
            console.error("Brevo email failed:", error.message);
        });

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
