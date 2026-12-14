
const express = require("express");
const router = express.Router();

const Contact = require("../models/Contact");

// POST a contact message
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const newContact = new Contact({
      name,
      email,
      subject,
      message
    });

    const savedContact = await newContact.save();

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      contact: savedContact
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to send message",
      error: error.message
    });
  }
});

module.exports = router;
