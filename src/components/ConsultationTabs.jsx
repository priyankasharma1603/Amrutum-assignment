import React, { useState } from "react";
import "../style/ConsultationTabs.css";

// Import your combined big images
import ConsultImage from "../assets/Consultations1.png";
import WithdrawImage from "../assets/Consultations2.png";
import ScheduleImage from "../assets/Consultations1.png";

export default function ConsultationTabs() {
  const tabs = ["Consultations", "Payment withdrawal", "Schedule"];

  const images = {
    Consultations: ConsultImage,
    "Payment withdrawal": WithdrawImage,
    Schedule: ScheduleImage,
  };

  const [activeTab, setActiveTab] = useState("Consultations");
  const [animation, setAnimation] = useState("");

  const handleTabChange = (tab) => {
    if (tab === activeTab) return;

    // First slide OUT the current image
    setAnimation("slide-out");

    setTimeout(() => {
      // Change image when slide-out ends
      setActiveTab(tab);
      setAnimation("slide-in");
    }, 350);

    setTimeout(() => {
      // Reset animation
      setAnimation("");
    }, 700);
  };

  return (
    <section className="consult-section">
      
      {/* Tabs */}
      <div className="tabs-wrapper">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => handleTabChange(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* IMAGE SLIDER */}
      <div className={`image-wrapper ${animation}`}>
        <img
          key={activeTab}
          src={images[activeTab]}
          alt="section"
          className="big-image"
        />
      </div>

      <button className="join-btn">Join Now</button>
    </section>
  );
}
