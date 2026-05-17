const express = require("express");
const router = express.Router();

const knowledge = [
  {
    keywords: ["20-20-20", "break", "screen"],
    reply:
      "The 20-20-20 rule is clinically recommended: every 20 minutes, look at something 20 feet away for 20 seconds. This reduces accommodative strain and restores natural blink patterns.",
  },
  {
    keywords: ["blink", "blinking"],
    reply:
      "Conscious full blinks redistribute your tear film. During screen work, blink rate drops up to 66%. Try slow, complete blinks every few minutes.",
  },
  {
    keywords: ["drop", "tears", "artificial"],
    reply:
      "Preservative-free artificial tears can relieve mild dry eye. Avoid redness-relief drops for daily use. Consult an eye doctor if symptoms persist beyond 2 weeks.",
  },
  {
    keywords: ["sleep", "rest"],
    reply:
      "Sleep supports overnight corneal repair. Adults should aim for 7–9 hours. Poor sleep increases inflammatory markers that worsen dry eye symptoms.",
  },
  {
    keywords: ["ac", "air condition", "humidity"],
    reply:
      "Air conditioning lowers humidity and accelerates tear evaporation. Use a humidifier, take breaks from direct AC airflow, and stay hydrated.",
  },
  {
    keywords: ["contact", "lens"],
    reply:
      "Contact lenses can disrupt the tear film. Limit wear time, use compatible lubricating drops, and never sleep in lenses unless prescribed.",
  },
  {
    keywords: ["red", "redness"],
    reply:
      "Eye redness with dryness may indicate inflammation or evaporative dry eye. If redness is persistent or painful, book an ophthalmology appointment.",
  },
  {
    keywords: ["burn", "burning"],
    reply:
      "Burning often signals tear film instability or meibomian gland dysfunction. Warm compresses and lid hygiene may help — see a specialist for chronic burning.",
  },
];

router.post("/", (req, res) => {
  const message = (req.body.message || "").toLowerCase();
  let reply =
    "I'm your DryEye AI assistant. Ask about screen habits, blinking, artificial tears, sleep, humidity, or when to see a doctor. This is educational guidance, not a medical diagnosis.";

  for (const item of knowledge) {
    if (item.keywords.some((k) => message.includes(k))) {
      reply = item.reply;
      break;
    }
  }

  if (message.includes("doctor") || message.includes("appointment")) {
    reply =
      "If you have persistent symptoms, vision changes, or severe pain, please book an appointment through our Doctor section. Early specialist evaluation prevents chronic dry eye.";
  }

  res.json({ reply, timestamp: new Date().toISOString() });
});

module.exports = router;
