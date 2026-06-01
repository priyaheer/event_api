const Event = require("../models/Event");

const createEvent = async (req, res) => {
  try {
    const event = await Event.create({
      ...req.body,
      organizer: req.user.id
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getEvents = async (req, res) => {
  try {
    const { category, location } = req.query;

    let filter = {};

    if (category) {
      filter.category = category;
    }

    if (location) {
      filter.location = location;
    }

    const events = await Event.find(filter)
      .populate("organizer", "name email");

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getSingleEvent = async (req, res) => {
  try {
    const event = await Event.findById(
      req.params.id
    );

    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const updateEvent = async (req, res) => {
  try {
    const event =
      await Event.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message: "Event Deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createEvent,
  getEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent
};