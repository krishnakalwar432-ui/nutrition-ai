// pages/api/profile/generateInsights.js
import { getRandomInsights, getThemedInsights } from '../../../lib/insightsDatabase';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { userData } = req.body;

    // Generate insights - using themed insights if user data provided, random otherwise
    let insights;
    if (userData && Object.keys(userData).length > 0) {
      insights = getThemedInsights(userData);
    } else {
      insights = getRandomInsights();
    }

    return res.status(200).json({ insights });

  } catch (error) {
    console.error("Error generating insights:", error);
    // Always return insights even on error
    return res.status(200).json({ insights: getRandomInsights() });
  }
}