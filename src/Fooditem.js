import React from 'react';
import './Fooditem.css';

function JunkFoodItems() {
  const junkFoods = [
    {
      emoji: '🍔',
      name: 'Burger',
      bad: 'High in fats, sodium, and calories.',
      tip: 'Limit to once a week and add veggies!'
    },
    {
      emoji: '🍟',
      name: 'French Fries',
      bad: 'Loaded with trans fats and salt.',
      tip: 'Eat baked potatoes instead sometimes.'
    },
    {
      emoji: '🍕',
      name: 'Pizza',
      bad: 'High in cheese fats and processed meat.',
      tip: 'Choose thin crust and more veggies.'
    },
    {
      emoji: '🍩',
      name: 'Donut',
      bad: 'Full of sugar and deep-fried fats.',
      tip: 'Eat as an occasional treat, not daily.'
    },
    {
      emoji: '🍫',
      name: 'Chocolate Bar',
      bad: 'Lots of sugar and saturated fats.',
      tip: 'Prefer dark chocolate, small pieces.'
    },
    {
      emoji: '🥤',
      name: 'Soft Drink',
      bad: 'Loaded with sugar and empty calories.',
      tip: 'Replace with water or fresh juice.'
    },
    {
      emoji: '🍦',
      name: 'Ice Cream',
      bad: 'High sugar and cream fats.',
      tip: 'Eat a small scoop, not a whole tub.'
    },
    {
      emoji: '🍿',
      name: 'Butter Popcorn',
      bad: 'Added butter and salt are unhealthy.',
      tip: 'Make plain popcorn at home!'
    },
    {
      emoji: '🍪',
      name: 'Cookies',
      bad: 'High in sugar, refined flour, and fats.',
      tip: 'Try homemade oatmeal cookies instead.'
    }
  ];

  return (
    <div className="junkfood-page">
      <h1 className="main-heading">Junk FoodItems</h1>
      <div className="junkfood-container">
        {junkFoods.map((food, index) => (
          <div className="junkfood-card" key={index}>
            <div className="food-emoji">{food.emoji}</div>
            <h2>{food.name}</h2>
            <p><span className="bad-label">⚠ Bad:</span> {food.bad}</p>
            <p><span className="tip-label">💡 Tip:</span> {food.tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default JunkFoodItems;
