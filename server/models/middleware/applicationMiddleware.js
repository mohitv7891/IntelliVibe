/**
 * Pre-save middleware to calculate overall score based on weighted components
 */
const calculateOverallScore = function(next) {
    if (this.isModified('aiMatchScore') || this.isModified('quizScore') || this.isModified('videoAnalysisReport.overallScore')) {
        const breakdown = this.scoringBreakdown;
        let totalWeight = 0;
        let weightedScore = 0;
        
        if (this.aiMatchScore !== null) {
            weightedScore += this.aiMatchScore * (breakdown.resumeWeight / 100);
            totalWeight += breakdown.resumeWeight;
        }
        
        if (this.quizScore !== null) {
            weightedScore += this.quizScore * (breakdown.quizWeight / 100);
            totalWeight += breakdown.quizWeight;
        }
        
        // Use optional chaining for safety
        if (this.videoAnalysisReport?.overallScore != null) {
            weightedScore += this.videoAnalysisReport.overallScore * (breakdown.videoWeight / 100);
            totalWeight += breakdown.videoWeight;
        }
        
        this.overallScore = totalWeight > 0 ? Math.round((weightedScore * 100) / totalWeight) : null;
    }
    
    next();
};

module.exports = {
    calculateOverallScore
};
