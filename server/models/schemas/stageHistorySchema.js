const mongoose = require('mongoose');
const { STAGE_STATUS } = require('../constants/applicationConstants');

const stageHistorySchema = new mongoose.Schema({
    stage: {
        type: String,
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
    status: {
        type: String,
        enum: Object.values(STAGE_STATUS),
        required: true,
    },
    score: Number,
    notes: String,
    scheduledDate: Date,
    employerContact: {
        name: String,
        email: String,
        phone: String,
    },
});

module.exports = stageHistorySchema;
