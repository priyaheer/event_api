const express = require("express");

const {
  createEvent,
  getEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent
} = require("../controllers/eventController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createEvent);

router.get("/", getEvents);

router.get("/:id", getSingleEvent);

router.put("/:id", protect, updateEvent);

router.delete("/:id", protect, deleteEvent);

module.exports = router;