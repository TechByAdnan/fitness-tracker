import React, { useState } from "react";

const mealPlans = {
  Teens: {
    Underweight: {
      Breakfast: "Oats with milk, banana, and almonds",
      Lunch: "Brown rice, dal, paneer, mixed vegetables",
      Snacks: "Peanut butter sandwich, fruit smoothie",
      Dinner: "Whole wheat chapati, chicken/fish or lentils, salad",
      
    },
    Overweight: {
      Breakfast: "Vegetable omelette, 1 toast, green tea",
      Lunch: "Quinoa, grilled chicken/fish, steamed veggies",
      Snacks: "Fruits, boiled eggs, roasted chickpeas",
      Dinner: "Chapati, dal, stir-fry vegetables",
      
    },
    Obesity: {
      Breakfast: "Sprouts salad, 1 boiled egg, herbal tea",
      Lunch: "Steamed vegetables, brown rice, lentils",
      Snacks: "Nuts in moderation, cucumber slices",
      Dinner: "Soup + salad + grilled tofu/chicken",
      
    },
  },
  Adults: {
    Underweight: {
      Breakfast: "Milkshake, oats, 2 boiled eggs",
      Lunch: "Chapati, dal, rice, sabzi, paneer",
      Snacks: "Trail mix, fruit juice, boiled potatoes",
      Dinner: "Brown rice, fish/chicken curry, vegetables",
      
    },
    Overweight: {
      Breakfast: "2 idlis, sambhar, green tea",
      Lunch: "Millet roti, dal, salad, curd",
      Snacks: "Fruit bowl, roasted makhana",
      Dinner: "Soup, 2 chapatis, grilled vegetables",
      
    },
    Obesity: {
      Breakfast: "Vegetable poha, black coffee (no sugar)",
      Lunch: "Steamed veggies, dal, 1 small roti",
      Snacks: "Apple slices, green tea",
      Dinner: "Clear soup + grilled paneer/tofu",
     
    },
  },
  Seniors: {
    Underweight: {
      Breakfast: "Milk with soaked almonds, soft oats",
      Lunch: "Khichdi, curd, mashed veggies",
      Snacks: "Fruit custard, soft boiled eggs",
      Dinner: "Dalia, moong dal soup, salad",
     
    },
    Overweight: {
      Breakfast: "Vegetable upma, herbal tea",
      Lunch: "Rice + dal + sabzi (lightly cooked)",
      Snacks: "Papaya slices, roasted chana",
      Dinner: "2 phulkas, palak paneer (low oil)",
     
    },
    Obesity: {
      Breakfast: "Green smoothie, 1 egg white, sprouts",
      Lunch: "Vegetable soup, 1 chapati, dal",
      Snacks: "Carrot sticks, herbal tea",
      Dinner: "Oats porridge with veggies",
      
    },
  },
};

const mealEmojis = {
  Breakfast: "🌅",
  Lunch: "☀️",
  Dinner: "🌙",
  Snacks: "🍎"
};

export default function Meal() {
  const [ageGroup, setAgeGroup] = useState("Adults");
  const [category, setCategory] = useState("Underweight");

  const plan = mealPlans[ageGroup][category];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
          Nutrition Meal Plans
        </h2>

        {/* Dropdowns */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <select
            className="p-3 border-2 border-emerald-200 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 focus:outline-none text-gray-700 font-medium min-w-32"
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
          >
            {Object.keys(mealPlans).map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>

          <select
            className="p-3 border-2 border-emerald-200 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200 focus:outline-none text-gray-700 font-medium min-w-32"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {Object.keys(mealPlans[ageGroup]).map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Meal Plan Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(plan).map(([meal, details], index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 p-6 flex flex-col items-center text-center border border-emerald-100 group cursor-pointer"
            >
              <div className="text-4xl mb-3 group-hover:animate-bounce">
                {mealEmojis[meal]}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-emerald-600 transition-colors duration-300">
                {meal}
              </h3>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                {details}
              </p>
              <div className="mt-4 w-full h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          ))}
        </div>

        {/* Category Badge */}
        <div className="flex justify-center mt-8">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2 rounded-full shadow-lg">
            <span className="font-semibold">
              {ageGroup} - {category} Plan
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}