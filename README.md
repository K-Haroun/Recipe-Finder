# Recipe Finder 🍳

A modern, responsive React application for discovering and exploring recipes. Built as a portfolio project to learn React fundamentals and best practices.

## 🌟 Features

- **Smart Search**: Real-time recipe search with debouncing to optimize API calls
- **Advanced Filtering**: Filter recipes by cuisine, diet type, and cooking time
- **Recipe Details**: View full recipe information including ingredients, instructions, and nutritional data
- **Trending Recipes**: Discover popular recipes curated from the API
- **Category Browse**: Quick access to recipes by category (Italian, Desserts, Vegan, BBQ)
- **Responsive Design**: Fully mobile-friendly with hamburger menu navigation
- **Interactive UI**: Smooth transitions, hover effects, and loading states

## 🛠️ Technologies Used

- **React** (Hooks: useState, useEffect, useRef)
- **Tailwind CSS** - Utility-first styling
- **Spoonacular API** - Recipe data and information
- **JavaScript (ES6+)**

## 📚 What I Learned

This project was built as a learning exercise to master React fundamentals:

- Component composition and reusability
- State management and lifting state up
- Side effects with useEffect
- Debouncing user input
- API integration and async operations
- Conditional rendering
- Props drilling and component communication
- Responsive design with Tailwind CSS
- Managing multiple filter states
- Component refactoring for cleaner code

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- Spoonacular API key (free tier: 150 requests/day)

### Installation

1. Clone the repository
```bash
git clone https://github.com/K-Haroun/Recipe-Finder.git
cd recipe-finder
```

2. Install dependencies
```bash
npm install
```

3. Get your API key
- Sign up at [Spoonacular](https://spoonacular.com/food-api)
- Copy your API key

4. Add your API key
- Open `src/RecipeSearch.js`
- Replace `YOUR_API_KEY` with your actual key

5. Run the app
```bash
npm start
```

The app will open at `http://localhost:3000`

## 📁 Project Structure
```
recipe-finder/
├── public/
│   └── images/          # Static images
├── src/
│   ├── App.js           # Main app component
│   ├── RecipeSearch.js  # Search page with filters
│   ├── RecipeDetail.js  # Recipe detail view
│   ├── RecipeCard.js    # Recipe card component
│   ├── RecipeShowcase.js # Trending recipe card
│   ├── CategoryShowcase.js # Category card
│   └── Spinner.js       # Loading spinner
└── package.json
```

## 🎨 Key Features Breakdown

### Debounced Search
Waits 500ms after user stops typing before making API calls to avoid excessive requests.

### Dynamic Filtering
Combines multiple filters (cuisine, diet, cooking time, health score) into a single API request.

### Component Architecture
- Separated concerns: Search, Detail, and Card components
- Lifted state for data persistence across views
- Reusable components for trending and category sections

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile navigation
- Collapsible filter section
- Grid layouts that adapt to screen size


## 📝 Notes

This is a portfolio/learning project. The API key is rate-limited to 150 requests per day on the free tier. For production use, consider upgrading or implementing caching strategies.

## 🤝 Acknowledgments

- Recipe data provided by [Spoonacular API](https://spoonacular.com/)
- Built while learning React with guidance and best practices
- Styled with [Tailwind CSS](https://tailwindcss.com/)
