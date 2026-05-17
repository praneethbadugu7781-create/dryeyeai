const express = require("express");
const { body, validationResult } = require("express-validator");
const Appointment = require("../models/Appointment");
const doctors = require("../data/doctors");

const router = express.Router();
const memoryAppointments = [];

router.get("/doctors", (_req, res) => {
  res.json(doctors);
});

router.post(
  "/",
  [
    body("doctorId").notEmpty(),
    body("date").notEmpty(),
    body("time").notEmpty(),
    body("symptoms").isLength({ min: 10 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const doctor = doctors.find((d) => d.id === req.body.doctorId);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    const payload = {
      userId: req.body.userId || "anonymous",
      doctorId: doctor.id,
      doctorName: doctor.name,
      date: req.body.date,
      time: req.body.time,
      symptoms: req.body.symptoms,
      status: "pending",
    };

    try {
      if (Appointment.db?.readyState === 1) {
        const doc = await Appointment.create(payload);
        return res.status(201).json(doc);
      }
    } catch {
      /* fallback */
    }

    const id = `apt_${Date.now()}`;
    const record = { id, ...payload, createdAt: new Date() };
    memoryAppointments.push(record);
    res.status(201).json(record);
  }
);

router.get("/", async (_req, res) => {
  try {
    if (Appointment.db?.readyState === 1) {
      const list = await Appointment.find().sort({ createdAt: -1 }).limit(50);
      return res.json(list);
    }
  } catch {
    /* fallback */
  }
  res.json(memoryAppointments);
});

module.exports = router;
