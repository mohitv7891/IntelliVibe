// Application status enums
const APPLICATION_STATUS = {
    PENDING: 'pending',
    REVIEWED: 'reviewed',
    SHORTLISTED: 'shortlisted',
    REJECTED: 'rejected',
    SELECTED_FOR_EMPLOYER: 'selected_for_employer',
    HIRED: 'hired',
    AI_INTERVIEW_PASSED: 'AI Interview Passed',
    AI_INTERVIEW_FAILED: 'AI Interview Failed'
};

// Screening stage enums
const SCREENING_STAGES = {
    RESUME_UPLOADED: 'resume_uploaded',
    RESUME_SCREENING: 'resume_screening',
    RESUME_REJECTED: 'resume_rejected',
    QUIZ_PENDING: 'quiz_pending',
    QUIZ_IN_PROGRESS: 'quiz_in_progress',
    QUIZ_FAILED: 'quiz_failed',
    VIDEO_PENDING: 'video_pending',
    VIDEO_IN_PROGRESS: 'video_in_progress',
    VIDEO_COMPLETED: 'video_completed',
    FINAL_REVIEW: 'final_review',
    SELECTED_FOR_EMPLOYER: 'selected_for_employer',
    EMPLOYER_SCHEDULED: 'employer_scheduled',
    EMPLOYER_INTERVIEW_COMPLETED: 'employer_interview_completed',
    HIRED: 'hired',
    MANUAL_REVIEW_NEEDED: 'manual_review_needed'
};

// Stage history status enums
const STAGE_STATUS = {
    COMPLETED: 'completed',
    PASSED: 'passed',
    FAILED: 'failed',
    IN_PROGRESS: 'in_progress',
    SCHEDULED: 'scheduled'
};

// Interview types
const INTERVIEW_TYPES = {
    PHONE: 'phone',
    VIDEO: 'video',
    ONSITE: 'onsite'
};

// Employer interview status
const EMPLOYER_INTERVIEW_STATUS = {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
};

// Employer interview decision
const EMPLOYER_DECISION = {
    HIRED: 'hired',
    REJECTED: 'rejected',
    PENDING: 'pending'
};

module.exports = {
    APPLICATION_STATUS,
    SCREENING_STAGES,
    STAGE_STATUS,
    INTERVIEW_TYPES,
    EMPLOYER_INTERVIEW_STATUS,
    EMPLOYER_DECISION
};