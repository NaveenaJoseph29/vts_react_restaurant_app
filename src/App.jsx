import React from "react";
import MenuSection from "./MenuSection";

function App() {
  const menuData = {
    Appetizers: [
      { id: 1, name: "Spring Rolls", price: 120, description: "Crispy rolls stuffed with veggies", isSpecial: false },
      { id: 2, name: "Chili Paneer", price: 180, description: "Spicy cottage cheese starter", isSpecial: true },
    ],
    "Main Courses": [
      { id: 3, name: "Butter Chicken", price: 250, description: "Creamy tomato-based curry", isSpecial: true },
      { id: 4, name: "Veg Fried Rice", price: 150, description: "Fried rice with mixed vegetables", isSpecial: false },
    ],
    Desserts: [
      { id: 5, name: "Gulab Jamun", price: 100, description: "Soft milk balls in sugar syrup", isSpecial: true },
      { id: 6, name: "Ice Cream", price: 80, description: "Choice of vanilla or chocolate", isSpecial: false },
    ],
  };

  return (
    <div style={{ textAlign: "center", padding: "20px", fontFamily: "Arial" }}>
      <h1>🍽️ Restaurant Menu Board</h1>
      {Object.entries(menuData).map(([category, items]) => (
        <MenuSection key={category} categoryTitle={category} items={items} />
      ))}
    </div>
  );
}

export default App;
