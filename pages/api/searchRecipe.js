import { GoogleGenerativeAI } from '@google/generative-ai';
import { getRecipeByQuery } from '../../lib/recipeDatabase';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ message: 'Query is required' });

    const apiKey = process.env.GEMINI_API_KEY;

    // If no valid API key, use extensive fallback database
    if (!apiKey || apiKey === 'YOUR_API_KEY_HERE' || apiKey.length < 20) {
      console.log('Using fallback recipe database for:', query);
      const fallbackRecipe = getRecipeByQuery(query);
      return res.status(200).json(fallbackRecipe);
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      const prompt = `Give me a detailed recipe for "${query}".

Format your response as a JSON object with these exact fields:
{
  "name": "Recipe name",
  "description": "2-3 sentence description",
  "prepTime": "X minutes",
  "cookTime": "X minutes", 
  "totalTime": "X minutes",
  "servings": number,
  "difficulty": "Easy/Medium/Hard",
  "cuisine": "Cuisine type",
  "ingredients": ["ingredient 1", "ingredient 2", ...],
  "instructions": ["step 1", "step 2", ...],
  "nutritionFacts": {"calories": number, "protein": number, "carbs": number, "fat": number},
  "tips": ["tip 1", "tip 2", ...],
  "imageDescription": "Description for food photo"
}

Return ONLY the JSON object, no markdown formatting or extra text.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      const cleaned = text.replace(/```json|```/g, '').trim();

      let recipeData;
      try {
        recipeData = JSON.parse(cleaned);
      } catch (e) {
        const match = cleaned.match(/\{[\s\S]*\}/);
        if (match) {
          try {
            recipeData = JSON.parse(match[0]);
          } catch (e2) {
            console.error('JSON parse failed, using fallback database');
            return res.status(200).json(getRecipeByQuery(query));
          }
        } else {
          console.error('No JSON found, using fallback database');
          return res.status(200).json(getRecipeByQuery(query));
        }
      }

      // Ensure all required fields exist
      recipeData.name = recipeData.name || query;
      recipeData.description = recipeData.description || '';
      recipeData.ingredients = recipeData.ingredients || [];
      recipeData.instructions = recipeData.instructions || [];
      recipeData.nutritionFacts = recipeData.nutritionFacts || { calories: 0, protein: 0, carbs: 0, fat: 0 };
      recipeData.tips = recipeData.tips || [];
      recipeData.imageDescription = recipeData.imageDescription || `Professional food photo of ${recipeData.name}`;

      return res.status(200).json(recipeData);
    } catch (error) {
      console.error('Gemini API error:', error.message);
      // On any API error, return from extensive database
      console.log('API failed, using fallback database for:', query);
      return res.status(200).json(getRecipeByQuery(query));
    }
  } catch (error) {
    console.error('Server error:', error);
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
}
