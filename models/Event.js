const mongoose = require('mongoose');

const eventSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User', // Referencing the User model
    },
    title: { type: String, required: [true, 'Title is required'] },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);