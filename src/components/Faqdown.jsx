import React from "react";
import "../style/DownloadSection.css";
import fullRightImage from "../assets/faq.png";
import chat from "../assets/chat.svg";

import google from "../assets/google-play.png";
import appstore from "../assets/app-store.png";

export default function DownloadSection() {
  return (
    <section className="download-section1">
      {/* LEFT CONTENT */}
      <div className="left-box">
        <h2 className="main-heading">
          Download Amrutam Ayurveda App Now
        </h2>

        <p className="subtext1">
          The Amrutam Ayurveda App is your one-stop app for all things Ayurveda!
           Apart from mimicking the website, the app has added benefits
        </p>

        {/* FEATURE GRID */}
        <div className="feature-grid">
          <div className="feature-card1">
            <img src={chat} alt="img" />
            <p>Access to Prescriptions</p>
          </div>

          <div className="feature-card1">
            <img src={chat} alt="img" />
            <p>Track health  <br/>efficiently</p>
          </div>

          <div className="feature-card1">
            <img src={chat} alt="img" />
            <p>Direct Chat with Doctors</p>
          </div>

          <div className="feature-card1">
            <img src={chat} alt="img" />
            <p>In-app reminders for consultations</p>
          </div>
        </div>

        {/* DOWNLOAD BUTTONS */}
        <div className="app-buttons">
          <img src={google} className="store-btn" alt="Google Play" />
          <img src={appstore} className="store-btn" alt="App Store" />
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="right-box">
        <img src={fullRightImage} alt="App UI" className="right-full-img1" />
      </div>
    </section>
  );
}
