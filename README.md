# AI Nutrition Planner 🥗

A modern AI-powered nutrition and fitness planning application built with Next.js.

## Features

- 🍽️ **Recipe Finder** - Search and discover detailed recipes with nutrition info
- 🤖 **AI Chat** - Get cooking tips, substitutions, and advice from AI Cook
- 📊 **Nutrition Tracking** - Log meals and track daily nutrition
- 💪 **Fitness Hub** - Track workouts and fitness goals
- 🛒 **Grocery List** - Smart shopping list suggestions
- 👤 **Profile** - Personalized AI health insights

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API (with robust fallback system)
- **Animation**: Framer Motion
- **3D**: React Three Fiber / Three.js

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/krishnakalwar432-ui/nutrition-ai.git

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env.local` file with:

```env
GEMINI_API_KEY=your_gemini_api_key (optional - app works without it!)
```

**Note:** The app includes an extensive fallback system, so all features work even without an API key!

## Deployment

This project is optimized for Vercel deployment:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/krishnakalwar432-ui/nutrition-ai)

## Built-in Fallback Data

The app includes:
- 30+ detailed recipes
- 80+ foods with nutrition data
- Smart AI chat responses
- Personalized health insights

All features work seamlessly even without external API configuration.

## License

MIT License
