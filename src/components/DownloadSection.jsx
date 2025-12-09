import React from "react";
import "../style/DownloadSection.css";
import fullRightImage from "../assets/APPO.png";
import img1 from "../assets/11.svg";
import img2 from "../assets/22.svg";
import img3 from "../assets/33.svg";
import img4 from "../assets/44.svg";
import google from "../assets/google-play.png";
import appstore from "../assets/app-store.png";

export default function DownloadSection() {
  return (
    <section className="download-section">
      {/* LEFT CONTENT */}
      <div className="left-box">
        <h2 className="main-heading">
          Get Started Today — <br /> Download the App Now!
        </h2>

        <p className="subtext">
          Simplify consultations, manage patients, and grow your practice—all in one place.
        </p>

        {/* FEATURE GRID */}
        <div className="feature-grid">
          <div className="feature-card">
            <img src={img1} alt="img" />
            <p>Build Trust and Community with Forum</p>
          </div>

          <div className="feature-card">
            <img src={img2} alt="img" />
            <p>Earn More with Pay Per Conversation</p>
          </div>

          <div className="feature-card">
            <img src={img3} alt="img" />
            <p>Attract Patients with 5-Minute Free Call</p>
          </div>

          <div className="feature-card">
            <img src={img4} alt="img" />
            <p>Instant Access to Your Earnings with Wallet</p>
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
        <img src={fullRightImage} alt="App UI" className="right-full-img" />
      </div>
    </section>
  );
}
