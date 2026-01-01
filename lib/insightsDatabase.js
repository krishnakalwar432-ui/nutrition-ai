// Enhanced AI Insights Database - Personalized health and fitness insights

export const INSIGHT_VARIATIONS = {
    nutrition: [
        "Your calorie intake has been well-balanced this week! You're averaging about 1,850 calories daily, which is right on track for your goals.",
        "Great job on hitting your protein targets! You've been consistent with lean proteins. Consider adding more colorful vegetables for antioxidants.",
        "Your fiber intake has improved by 15% this week. Keep including whole grains and legumes to support digestive health.",
        "You've reduced your sodium intake noticeably. This helps with blood pressure and reduces water retention. Nice work!",
        "Your meal timing looks good - eating within a 10-12 hour window supports healthy metabolism and energy levels.",
        "You're doing well with hydration based on your water-rich food choices. Cucumbers, melons, and soups all contribute!",
        "Your carb distribution is well-balanced between meals. This helps maintain steady energy and blood sugar levels.",
        "Excellent variety in your protein sources this week! Mixing fish, chicken, legumes, and dairy gives you a complete amino acid profile."
    ],

    fitness: [
        "Your workout consistency is impressive! You've maintained 4+ active days this week. Your body is building great endurance.",
        "Great job on increasing your step count by 12% this week! Walking is one of the best forms of sustainable exercise.",
        "Your strength training sessions are showing results - keep up the progressive overload and remember to rest between sessions.",
        "The mix of cardio and strength training in your routine is ideal for overall fitness. You're building both endurance and muscle.",
        "Your recovery days are just as important as workout days. The rest you took mid-week helps prevent burnout and injury.",
        "Morning workouts seem to work well for you - they boost metabolism and energy levels for the entire day!",
        "You've been consistent with your flexibility work. This helps prevent injury and improves your range of motion.",
        "Your heart rate zones during exercise show good intensity variation. This HIIT-style training is very effective."
    ],

    goals: [
        "You're 67% of the way to your monthly fitness goal! At this pace, you'll exceed your target by week's end.",
        "Your consistency has been your superpower - showing up regularly matters more than perfect workouts. Keep it up!",
        "You've maintained your streak for 12 days now! Building habits takes time, and you're well on your way.",
        "Your weight trend is moving in the right direction with healthy, sustainable progress. No crash diets here!",
        "You've logged meals for 8 days straight - this awareness alone helps most people make better food choices.",
        "Your body composition is improving even if the scale hasn't moved much. Muscle weighs more than fat!",
        "You're building sustainable habits that will serve you long-term. Quick fixes don't last - what you're doing does.",
        "Based on your progress, you're on track to reach your goal 2 weeks ahead of schedule. Excellent momentum!"
    ],

    recommendation: [
        "Try adding a 10-minute stretching routine before bed. It improves sleep quality and next-day flexibility.",
        "Consider meal prepping on Sundays - having healthy options ready makes good choices easier all week.",
        "Add one more serving of leafy greens daily. They're nutrient-dense and support energy levels.",
        "Try eating your largest meal earlier in the day. Studies show this can improve energy and metabolism.",
        "Focus on progressive overload in your strength training - add reps or weight each week for continued progress.",
        "Consider tracking your sleep alongside nutrition. Quality rest impacts hunger hormones and recovery.",
        "Take a recovery walk on rest days instead of complete inactivity. Light movement aids muscle recovery.",
        "Try the 'eat the rainbow' approach - different colored foods provide different nutrients and antioxidants."
    ]
};

// Function to get randomized insights
export function getRandomInsights() {
    return {
        nutrition: INSIGHT_VARIATIONS.nutrition[Math.floor(Math.random() * INSIGHT_VARIATIONS.nutrition.length)],
        fitness: INSIGHT_VARIATIONS.fitness[Math.floor(Math.random() * INSIGHT_VARIATIONS.fitness.length)],
        goals: INSIGHT_VARIATIONS.goals[Math.floor(Math.random() * INSIGHT_VARIATIONS.goals.length)],
        recommendation: INSIGHT_VARIATIONS.recommendation[Math.floor(Math.random() * INSIGHT_VARIATIONS.recommendation.length)]
    };
}

// Function to get themed insights based on user data
export function getThemedInsights(userData) {
    const insights = {
        nutrition: "",
        fitness: "",
        goals: "",
        recommendation: ""
    };

    // Pick relevant insights based on available user data
    if (userData?.healthData?.weight || userData?.goals?.includes('weight')) {
        insights.nutrition = "Your calorie tracking has been consistent. Maintaining awareness of your intake is the foundation of successful weight management.";
    } else {
        insights.nutrition = INSIGHT_VARIATIONS.nutrition[Math.floor(Math.random() * INSIGHT_VARIATIONS.nutrition.length)];
    }

    if (userData?.stats?.workoutsThisWeek > 3) {
        insights.fitness = `Amazing effort with ${userData.stats.workoutsThisWeek} workouts this week! Your consistency is building real strength and endurance.`;
    } else {
        insights.fitness = INSIGHT_VARIATIONS.fitness[Math.floor(Math.random() * INSIGHT_VARIATIONS.fitness.length)];
    }

    if (userData?.stats?.streak > 7) {
        insights.goals = `Your ${userData.stats.streak}-day streak is incredible! You're well past the habit-forming stage. This commitment will pay dividends.`;
    } else {
        insights.goals = INSIGHT_VARIATIONS.goals[Math.floor(Math.random() * INSIGHT_VARIATIONS.goals.length)];
    }

    insights.recommendation = INSIGHT_VARIATIONS.recommendation[Math.floor(Math.random() * INSIGHT_VARIATIONS.recommendation.length)];

    return insights;
}

export default { getRandomInsights, getThemedInsights, INSIGHT_VARIATIONS };
