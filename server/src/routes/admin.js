const express = require("express");
const { body, validationResult } = require("express-validator");
const Appointment = require("../models/Appointment");
const doctors = require("../data/doctors");
const { signToken, adminAuth } = require("../middleware/adminAuth");

const router = express.Router();

router.post(
  "/login",
  [body("doctorId").notEmpty(), body("pin").notEmpty()],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { doctorId, pin } = req.body;
    const doctor = doctors.find((d) => d.id === doctorId);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const expectedPin = process.env.ADMIN_PIN || "dryeye2024";
    if (pin !== expectedPin) {
      return res.status(401).json({ message: "Invalid PIN" });
    }

    const token = signToken(doctorId, process.env.ADMIN_SECRET);
    res.json({
      token,
      doctor: { id: doctor.id, name: doctor.name, specialty: doctor.specialty, avatar: doctor.avatar },
    });
  }
);

router.get("/me", adminAuth, (req, res) => {
  const doctor = doctors.find((d) => d.id === req.doctorId);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  res.json({
    id: doctor.id,
    name: doctor.name,
    specialty: doctor.specialty,
    hospital: doctor.hospital,
    avatar: doctor.avatar,
  });
});

router.get("/appointments", adminAuth, async (req, res) => {
  const { status } = req.query;

  try {
    if (Appointment.db?.readyState !== 1) {
      return res.status(503).json({ message: "Database not connected" });
    }

    const filter = { doctorId: req.doctorId };
    if (status && ["pending", "confirmed", "cancelled"].includes(status)) {
      filter.status = status;
    }

    const list = await Appointment.find(filter).sort({ createdAt: -1 }).limit(100);
    const stats = {
      total: await Appointment.countDocuments({ doctorId: req.doctorId }),
      pending: await Appointment.countDocuments({ doctorId: req.doctorId, status: "pending" }),
      confirmed: await Appointment.countDocuments({ doctorId: req.doctorId, status: "confirmed" }),
      cancelled: await Appointment.countDocuments({ doctorId: req.doctorId, status: "cancelled" }),
    };

    return res.json({ appointments: list, stats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load appointments" });
  }
});

router.patch("/appointments/:id", adminAuth, async (req, res) => {
  const { status } = req.body;
  if (!["pending", "confirmed", "cancelled"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  try {
    if (Appointment.db?.readyState !== 1) {
      return res.status(503).json({ message: "Database not connected" });
    }

    const updated = await Appointment.findOneAndUpdate(
      { _id: req.params.id, doctorId: req.doctorId },
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update appointment" });
  }
});

module.exports = router;
