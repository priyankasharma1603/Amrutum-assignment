import React, { useState } from "react";
import "../style/JoinCircleOfCare.css";

// Replace these with your real images
import ImgStep1 from "../assets/form1.png";
import ImgStep2 from "../assets/form2.png";
import ImgStep3 from "../assets/form3.png";
import ImgStep4 from "../assets/form4.png";

export default function JoinCircleOfCare() {
  const steps = [
    {
      title: "Step 1: Get your referral code",
      desc: "Contact us to receive your unique referral code.",
      image: ImgStep1,
    },
    {
      title: "Step 2: Register on Amrutam",
      desc: "Sign up on the Amrutam Doctors app or website to join our specialist network.",
      image: ImgStep2,
    },
    {
      title: "Step 3: Complete KYC",
      desc: "Fill in your details and upload the required documents for verification.",
      image: ImgStep3,
    },
    {
      title: "Step 4: Start consulting",
      desc: "Once verified, begin offering consultations and helping patients.",
      image: ImgStep4,
    },
  ];

  const [activeImage, setActiveImage] = useState(steps[0].image);

  return (
    <section className="join-section">
      <div className="join-container">
        {/* Header */}
        <div className="join-header">
          <h2>Join Our Circle of Care</h2>
          <p>Becoming a part of Amrutam is simple</p>
        </div>

        <div className="join-content">
          {/* LEFT SIDE — STEPS */}
          <div className="join-left">
            {steps.map((step, index) => (
              <div
                key={index}
                className="step-card"
                onMouseEnter={() => setActiveImage(step.image)}
              >
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE — IMAGE */}
          <div className="join-right">
            <img src={activeImage} alt="Step Preview" className="join-image" />
          </div>
        </div>
      </div>
    </section>
  );
}
