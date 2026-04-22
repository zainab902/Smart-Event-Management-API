const Event = require('../models/Event');

const createEvent = async (req, res) => {
    const { title, description, date, location } = req.body;

    if (!title || !description || !date || !location) {
        return res.status(400).json({ message: 'Please include all fields' });
    }

    const event = await Event.create({
        title, description, date, location,
        user: req.user.id
    });

    res.status(201).json(event);
};

const getEvents = async (req, res) => {
    const events = await Event.find().populate('user', 'name email');
    res.status(200).json(events);
};

module.exports = { createEvent, getEvents };