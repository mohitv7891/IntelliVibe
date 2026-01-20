const mongoose = require('mongoose');

const videoTranscriptSchema = new mongoose.Schema({
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'InterviewQuestion' }, 
    question: String,
    answer: String,
    duration: Number, 
});

module.exports = videoTranscriptSchema;
