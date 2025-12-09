import React from "react";
import "../style/featured.css";

// Importing all images from src/assets
import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";
import img4 from "../assets/4.png";
import img5 from "../assets/5.png";
import img6 from "../assets/6.png";
import img7 from "../assets/7.png";
import img8 from "../assets/8.png";
import img9 from "../assets/9.png";

export default function Featured() {
  return (
    <section className="featured-section py-16">

      {/* HEADER */}
      <div className="featured-header">
        <h2 className="featured-title">Featured</h2>

        <p className="featured-subtitle">
          Recognized and celebrated by leading publications – Amrutam in the spotlight!
        </p>
      </div>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-content">

          {/* First set */}
          <img src={img1} height={90} alt="Times of India" />
          <img src={img2} height={70} alt="YourStory" />
          <img src={img3}  height={58} alt="Traveler" />
          <img src={img4} height={68} alt="Living" />
          <img src={img5} height={90} alt="Voice of Fashion" />
          <img src={img6} height={46} alt="GQ" />
          <img src={img7} height={63} alt="Lifestyle Asia" />
          <img src={img8} height={35} alt="Vogue" />
          <img src={img9} height={64} alt="Forbes 30 Under 30" />

          {/* Duplicate set for infinite scroll */}
          <img src={img1} height={90} alt="Times of India" />
          <img src={img2} height={70} alt="YourStory" />
          <img src={img3}  height={58} alt="Traveler" />
          <img src={img4} height={68} alt="Living" />
          <img src={img5} height={90} alt="Voice of Fashion" />
          <img src={img6} height={46} alt="GQ" />
          <img src={img7} height={63} alt="Lifestyle Asia" />
          <img src={img8} height={35} alt="Vogue" />
          <img src={img9} height={64} alt="Forbes 30 Under 30" />
        </div>
      </div>

    </section>
  );
}
