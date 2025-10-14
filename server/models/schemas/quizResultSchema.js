const mongoose = require('mongoose');

const quizResultSchema = new mongoose.Schema({
    questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
    userAnswer: Number,
    correctAnswer: Number,
    isCorrect: Boolean,
});

module.exports = quizResultSchema;
