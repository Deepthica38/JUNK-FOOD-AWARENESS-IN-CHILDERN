import React from 'react'
import './Disadvantages.css';

function Disadvantages() {
  return (
    <div>
      <h1 className="main-heading">Disadvantages Caused by JunkFood</h1>
      <div className="container">
        <div className="card">
          <div className="header">
            <span className="emoji">😴</span>
            <h2>Low Energy</h2>
          </div>
          <p>Junk food gives you quick energy that crashes fast, making you tired.</p>
          <div className="tip">
            <span className="tip-emoji">💡</span>
            Tip: Eat whole grains for lasting energy!
          </div>
        </div>
        <div className="card">
          <div className="header">
            <span className="emoji">🟣</span>
            <h2>Poor Concentration</h2>
          </div>
          <p>Too much sugar can make it hard to focus on schoolwork and activities.</p>
          <div className="tip">
            <span className="tip-emoji">💡</span>
            Tip: Eat brain foods like nuts and fish!
          </div>
        </div>
        <div className="card">
          <div className="header">
            <span className="emoji">🤒</span>
            <h2>Weak Immune System</h2>
          </div>
          <p>Junk food lacks vitamins that help fight off sickness.</p>
          <div className="tip">
            <span className="tip-emoji">💡</span>
            Tip: Eat colorful fruits and vegetables!
          </div>
        </div>
        <div className="card">
          <div className="header">
            <span className="emoji">🔄</span>
            <h2>Bad Habits</h2>
          </div>
          <p>Eating junk food regularly can become a hard habit to break.</p>
          <div className="tip">
            <span className="tip-emoji">💡</span>
            Tip: Start eating healthy foods little by little!
          </div>
        </div>
      </div>
    </div>
  );
}

export default Disadvantages;
