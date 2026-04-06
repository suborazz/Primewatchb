const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");

// CREATE LEAD (FROM CONTACT FORM) 📩
router.post("/create", async (req, res) => {
  const { name, whatsapp, email, message } = req.body;
  try {
    const newLead = await Lead.create({ name, whatsapp, email, message });
    res.status(201).json({ success: true, lead: newLead });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET ALL LEADS FOR ADMIN 📋
router.get("/", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, leads });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE LEAD STATUS 🚦
router.put("/:id/status", async (req, res) => {
  const { status } = req.body;
  try {
    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.status(200).json({ success: true, lead: updatedLead });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
