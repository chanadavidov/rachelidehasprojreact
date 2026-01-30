import React, { createContext, useState } from 'react';

const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
    const [recipes, setRecipes] = useState([
        {
            id: 1,
            name: "קציצות בשר",
            prepTime: 35,
            ingredients: ["בשר טחון", "בצל", "פירורי לחם", "תיבול"],
            category: "בשרי",
            isFavorite: false
        },
        {
            id: 2,
            name: "פיצה",
            prepTime: 40,
            ingredients: ["בצק", "רוטב עגבניות", "גבינה", "תוספות"],
            category: "חלבי",
            isFavorite: true
        },
        {
            id: 3,
            name: "מוקפץ ירקות",
            prepTime: 15,
            ingredients: ["גזר", "ברוקולי", "פפריקה", "רוטב סויה"],
            category: "פרווה",
            isFavorite: false
        },
        {
            id: 4,
            name: "עוגת גבינה",
            prepTime: 50,
            ingredients: ["גבינת שמנת", "סוכר", "בצק"],
            category: "חלבי",
            isFavorite: true
        },
        {
            id: 5,
            name: "קוסקוס עם ירקות",
            prepTime: 30,
            ingredients: ["קוסקוס", "גזר", "קישוא", "תיבול"],
            category: "פרווה",
            isFavorite: false
        },
        {
            id: 6,
            name: "שקשוקה",
            prepTime: 20,
            ingredients: ["ביצים", "עגבניות", "בצל", "תיבול"],
            category: "פרווה",
            isFavorite: true
        }
    ]);

  return (
    <RecipeContext.Provider value={{ recipes, setRecipes }}>
      {children}
    </RecipeContext.Provider>
  );
};

export default RecipeContext;