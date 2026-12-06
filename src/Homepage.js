import React from "react";
import "./Homepage.css"; // Import the unique CSS

function Homepage() {
  return (
    <section className="home-hero-section">
      <h1 className="home-hero-title">
        Welcome to the Junkfood Awareness Program
      </h1>
      <a
        href="https://www.youtube.com/results?search_query=junk+food+awareness"
        target="_blank"
        rel="noopener noreferrer"
        className="home-hero-button"
      >
        Learn More About Junkfood Disadvantages<br />
        by click on this directly connected the youtube<br />
        Junkfood Awareness Tutorials if provided Informationhere is not enough!
      </a>
    </section>
  );
}

export default Homepage;
