import React from "react";
import "./About.css";
import image from "./images/wats.jpg";

export default function AwarenessCard() {
  return (
    <div className="card-wrapper">
      <div className="card-box">
        <h1 className="card-title">Junk Food Awareness Program</h1>
        <img
          src={image}   // ✅ no quotes here
          alt="Awareness Program"
          className="card-image"
        />
        <p className="card-text">
          We visited the High School in Sankarabharthipuram, Narasaraopeta to
          educate children about the harmful effects of junk food. Students
          learned how fast food, packaged snacks, and sugary drinks can affect
          their health and growth. The session encouraged them to choose
          healthier alternatives like fruits, vegetables, and homemade snacks
          while staying active through sports and daily exercise.
        </p>
      </div>
    </div>
  );
}
