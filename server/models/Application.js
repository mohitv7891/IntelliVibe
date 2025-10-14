const mongoose = require('mongoose');

// Import modular schemas
const stageHistorySchema = require('./schemas/stageHistorySchema');
const quizResultSchema = require('./schemas/quizResultSchema');
const videoTranscriptSchema = require('./schemas/videoTranscriptSchema');

// Import constants and methods
const { APPLICATION_STATUS, SCREENING_STAGES, INTERVIEW_TYPES, EMPLOYER_INTERVIEW_STATUS, EMPLOYER_DECISION } = require('./constants/applicationConstants');
const { calculateProgressPercentage, getCurrentStageInfo } = require('./methods/applicationMethods');
const { calculateOverallScore } = require('./middleware/applicationMiddleware');

const applicationSchema = new mongoose.Schema({
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    resumeUrl: { type: String, required: true },
    
    status: {
        type: String,
        enum: Object.values(APPLICATION_STATUS),
        default: APPLICATION_STATUS.PENDING,
    },
    
    // Screening stage tracking - Updated with new stages
    screeningStage: {
        type: String,
        enum: Object.values(SCREENING_STAGES),
        default: SCREENING_STAGES.RESUME_UPLOADED,
    },
    
    stageHistory: [stageHistorySchema],
    
    aiMatchScore: { type: Number, min: 0, max: 100, default: null },
    aiJustification: { type: String, default: null },
    aiAnalysisDate: { type: Date, default: null },
    
    // --- IMPROVEMENT: Provide a default to prevent runtime errors ---
    skillsGapAnalysis: {
        type: {
            matched: [String],
            missing: [String],
            additional: [String],
            matchPercentage: Number,
        },
        default: () => ({ matched: [], missing: [], additional: [] })
    },
    
    quizStartedAt: { type: Date, default: null },
    quizCompletedAt: { type: Date, default: null },
    quizScore: { type: Number, min: 0, max: 100, default: null },
    quizResults: [quizResultSchema],
    quizAttempts: { type: Number, default: 0 },
    
    videoInterviewUrl: { type: String, default: null },
    videoInterviewStartedAt: { type: Date, default: null },
    videoInterviewCompletedAt: { type: Date, default: null },
    
    // --- IMPROVEMENT: Provide a default and use the new transcript schema ---
    videoAnalysisReport: {
        type: {
            overallScore: Number,
            communicationScore: Number,
            technicalScore: Number,
            confidenceScore: Number,
            transcripts: [videoTranscriptSchema], // Use the defined schema
            feedback: String,
            redFlags: [String],
        },
        default: () => ({ transcripts: [], redFlags: [] })
    },
    
    // Employer scheduling fields
    employerInterview: {
        scheduledDate: Date,
        scheduledTime: String,
        interviewType: {
            type: String,
            enum: Object.values(INTERVIEW_TYPES),
            default: INTERVIEW_TYPES.VIDEO
        },
        employerContact: {
            name: String,
            email: String,
            phone: String,
        },
        meetingLink: String,
        location: String,
        notes: String,
        status: {
            type: String,
            enum: Object.values(EMPLOYER_INTERVIEW_STATUS),
            default: EMPLOYER_INTERVIEW_STATUS.PENDING
        },
        feedback: String,
        decision: {
            type: String,
            enum: Object.values(EMPLOYER_DECISION),
            default: EMPLOYER_DECISION.PENDING
        }
    },
    
    // Auto-processing flags
    autoProcessed: {
        type: Boolean,
        default: false,
    },
    autoProcessedAt: {
        type: Date,
        default: null,
    },
    
    overallScore: { type: Number, default: null },
    scoringBreakdown: {
        resumeWeight: { type: Number, default: 40 },
        quizWeight: { type: Number, default: 30 },
        videoWeight: { type: Number, default: 30 },
    },
    
    // Progress tracking
    progressPercentage: {
        type: Number,
        min: 0,
        max: 100,
        default: 0,
    },
    
}, {
    timestamps: true,
});

applicationSchema.index({ job: 1, candidate: 1 }, { unique: true });
applicationSchema.index({ job: 1, screeningStage: 1 });
applicationSchema.index({ candidate: 1, status: 1 });

// Pre-save middleware
applicationSchema.pre('save', calculateOverallScore);

// Instance methods
applicationSchema.methods.calculateProgressPercentage = calculateProgressPercentage;
applicationSchema.methods.getCurrentStageInfo = getCurrentStageInfo;

const Application = mongoose.model('Application', applicationSchema);

module.exports = Application;