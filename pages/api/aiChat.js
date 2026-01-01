import { GoogleGenerativeAI } from '@google/generative-ai';
import { getSmartChatResponse } from '../../lib/chatResponses';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  try {
    const { message, recipe } = req.body;
    if (!message) return res.status(400).json({ message: 'Message is required' });

    const apiKey = process.env.GEMINI_API_KEY;

    // If no valid API key, use smart fallback responses
    if (!apiKey || apiKey === 'YOUR_API_KEY_HERE' || apiKey.length < 20) {
      console.log('Using smart fallback chat response');
      const smartReply = getSmartChatResponse(message, recipe);
      return res.status(200).json({ reply: smartReply });
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

      let context = 'You are AI Cook, a friendly and knowledgeable cooking and nutrition assistant.';
      if (recipe) {
        context += ` The user is currently viewing a recipe for ${recipe.name}.`;
        if (recipe.ingredients) {
          context += ` Key ingredients include: ${Array.isArray(recipe.ingredients) ? recipe.ingredients.slice(0, 5).join(', ') : 'various ingredients'}.`;
        }
      }

      const prompt = `${context}

User question: ${message}

Provide a helpful, friendly, and concise response with practical cooking advice. Keep your answer focused and actionable. If the question relates to the current recipe, give specific guidance.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return res.status(200).json({ reply: text });
    } catch (error) {
      console.error('Gemini chat error:', error.message);
      // Return smart fallback on any API error
      return res.status(200).json({ reply: getSmartChatResponse(message, recipe) });
    }
  } catch (error) {
    console.error('AI chat server error:', error);
    return res.status(200).json({ reply: getSmartChatResponse(req.body?.message || '') });
  }
}
