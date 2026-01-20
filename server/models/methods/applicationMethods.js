/**
 * Calculate progress percentage based on current screening stage
 */
const calculateProgressPercentage = function() {
    const stageProgress = {
        'resume_uploaded': 10,
        'resume_screening': 20,
        'resume_rejected': 100, // End state
        'quiz_pending': 30,
        'quiz_in_progress': 40,
        'quiz_failed': 100, // End state
        'video_pending': 50,
        'video_in_progress': 60,
        'video_completed': 70,
        'video_failed': 100, // End state
        'final_review': 80,
        'selected_for_employer': 85,
        'employer_scheduled': 90,
        'employer_interview_completed': 95,
        'hired': 100,
        'manual_review_needed': 25
    };
    
    this.progressPercentage = stageProgress[this.screeningStage] || 0;
    return this.progressPercentage;
};

/**
 * Get current stage information including title, description, icon, and color
 */
const getCurrentStageInfo = function() {
    const stageInfo = {
        'resume_uploaded': {
            title: 'Resume Uploaded',
            description: 'Your resume has been uploaded and is being processed',
            icon: '📄',
            color: 'blue'
        },
        'resume_screening': {
            title: 'AI Resume Analysis',
            description: 'AI is analyzing your resume against job requirements',
            icon: '🤖',
            color: 'blue'
        },
        'resume_rejected': {
            title: 'Resume Screening Failed',
            description: 'Your resume did not meet the minimum requirements',
            icon: '❌',
            color: 'red'
        },
        'quiz_pending': {
            title: 'Skills Assessment Pending',
            description: 'You qualify for the technical skills assessment',
            icon: '📝',
            color: 'green'
        },
        'quiz_in_progress': {
            title: 'Skills Assessment in Progress',
            description: 'Complete the technical skills assessment',
            icon: '⏳',
            color: 'yellow'
        },
        'quiz_failed': {
            title: 'Skills Assessment Failed',
            description: 'You did not pass the technical skills assessment',
            icon: '❌',
            color: 'red'
        },
        'video_pending': {
            title: 'Video Interview Pending',
            description: 'You qualify for the AI-powered video interview',
            icon: '🎥',
            color: 'green'
        },
        'video_in_progress': {
            title: 'Video Interview in Progress',
            description: 'Complete the AI-powered video interview',
            icon: '⏳',
            color: 'yellow'
        },
        'video_completed': {
            title: 'Video Interview Completed',
            description: 'Your video interview has been analyzed',
            icon: '✅',
            color: 'green'
        },
        'video_failed': {
            title: 'Video Interview Failed',
            description: 'You did not pass the video interview',
            icon: '❌',
            color: 'red'
        },
        'final_review': {
            title: 'Final Review',
            description: 'Your application is under final review',
            icon: '🔍',
            color: 'blue'
        },
        'selected_for_employer': {
            title: 'Selected for Employer Interview',
            description: 'Congratulations! You\'ve been selected for the final interview',
            icon: '🎉',
            color: 'green'
        },
        'employer_scheduled': {
            title: 'Employer Interview Scheduled',
            description: 'Your interview with the employer has been scheduled',
            icon: '📅',
            color: 'green'
        },
        'employer_interview_completed': {
            title: 'Employer Interview Completed',
            description: 'Your interview with the employer has been completed',
            icon: '✅',
            color: 'blue'
        },
        'hired': {
            title: 'Hired',
            description: 'Congratulations! You have been hired',
            icon: '🎊',
            color: 'green'
        },
        'manual_review_needed': {
            title: 'Manual Review Required',
            description: 'Your application requires manual review',
            icon: '👤',
            color: 'orange'
        }
    };
    
    return stageInfo[this.screeningStage] || {
        title: 'Unknown Stage',
        description: 'Application status is unclear',
        icon: '❓',
        color: 'gray'
    };
};

module.exports = {
    calculateProgressPercentage,
    getCurrentStageInfo
};
