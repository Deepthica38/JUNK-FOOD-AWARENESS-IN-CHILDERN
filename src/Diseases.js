import React from 'react';
import './Diseases.css';

export default function Diseases() {
  const diseases = [
    {
      emoji: "🍔",
      title: "Obesity",
      description: "Eating too much junk food can lead to unhealthy weight gain and obesity.",
      tip: "Tip: Balance your meals with fruits and veggies!"
    },
    {
      emoji: "💓",
      title: "Heart Disease",
      description: "High fat and sugar intake increases the risk of heart disease.",
      tip: "Tip: Choose whole grains and healthy fats!"
    },
    {
      emoji: "🦷",
      title: "Tooth Decay",
      description: "Sugary snacks and drinks can cause cavities and poor dental health.",
      tip: "Tip: Brush twice a day and eat less sugar!"
    },
    {
      emoji: "🍭",
      title: "Diabetes",
      description: "High sugar diets raise your risk of type 2 diabetes.",
      tip: "Tip: Pick snacks with natural sugars like fruits!"
    }
  ];

  return (
    <div className="diseases-container">
      <h1>Diseases Caused by Junk Food</h1>
      <div className="disease-cards">
        {diseases.map((disease, index) => (
          <div key={index} className="disease-card">
            <h2>{disease.emoji} {disease.title}</h2>
            <p>{disease.description}</p>
            <div className="tip">{disease.tip}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
