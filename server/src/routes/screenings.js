const express = require("express");
const { body, validationResult } = require("express-validator");
const Screening = require("../models/Screening");
const { calculateRisk } = require("../lib/riskEngine");

const router = express.Router();
const memoryStore = [];

router.post(
  "/",
  [
    body("answers").isObject().withMessage("answers required"),
    body("answers.screenTime").notEmpty(),
    body("answers.sleep").notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { answers, userId = "anonymous" } = req.body;
    const result = calculateRisk(answers);
    const payload = {
      userId,
      answers,
      ...result,
    };

    try {
      if (Screening.db?.readyState === 1) {
        const doc = await Screening.create(payload);
        return res.status(201).json({ id: doc._id, ...result, answers });
      }
    } catch {
      /* fallback */
    }

    const id = `mem_${Date.now()}`;
    memoryStore.push({ id, ...payload });
    res.status(201).json({ id, ...result, answers });
  }
);

router.get("/:id", async (req, res) => {
  try {
    if (Screening.db?.readyState === 1) {
      const doc = await Screening.findById(req.params.id);
      if (doc) return res.json(doc);
    }
  } catch {
    /* fallback */
  }

  const found = memoryStore.find((s) => s.id === req.params.id);
  if (!found) return res.status(404).json({ message: "Screening not found" });
  res.json(found);
});

module.exports = router;
