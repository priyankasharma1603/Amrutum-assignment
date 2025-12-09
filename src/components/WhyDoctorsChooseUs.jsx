import React from "react";
import "../style/WhyDoctorsChooseUs.css";

import DoctorCard from "../assets/doctor-card.png"; // ONLY ONE LEFT IMAGE
import ForumCard from "../assets/forum-card.png";
import Session from "../assets/session-mode.png";
import Wallet from "../assets/wallet.png";
import Free from "../assets/free.png";

export default function WhyDoctorsChooseUs() {
  return (
    <section className="why-section">
      <div className="why-wrapper">

        {/* Header */}
        <div className="why-header">
          <h2>Why Doctors Choose Us?</h2>
          <p>
            Unlock the Benefits of Smarter Healthcare Management and Patient Care
          </p>
        </div>

        {/* ROW 1 */}
        <div className="why-row">
          {/* LEFT SIDE (Only One Image) */}
          <div className="why-left">

            <img
              src={DoctorCard}
              alt="doctor card"
              className="single-left-image"
            />
          </div>

          {/* RIGHT TEXT */}
          <div className="why-right">
            <h3>
              Instant <span className="highlight">FREE </span>5–Mins Call
            </h3>
            <p>
              We understand the importance of building trust with your patients.
              That’s why Amrutam offers a <strong>free 5–minute call</strong>,
              helping you connect instantly and foster lasting patient
              relationships with ease.
            </p>
          </div>
        </div>

        {/* ROW 2 */}
        <div className="why-row second-row">
          <div className="why-text-left">
            <h3>Forum for Meaningful Connections</h3>
            <p>
              We value your journey in Ayurveda. The Amrutam Forum helps you engage
              with patients, answer questions, while the “Thoughts” section allows
              you to share deeper Ayurvedic wisdom.
            </p>
          </div>

          {/* RIGHT SIDE — Forum Card */}
          <div className="why-right-forum">

            <img
              src={ForumCard}
              alt="forum card"
              className="forum-card"
            />
          </div>
        </div>
        
        {/* ROW 3 */}
        <div className="why-row">
          {/* LEFT SIDE (Only One Image) */}
          <div className="why-left">

            <img
              src={Session}
              alt="doctor card"
              className="single-left-image"
            />
          </div>

          {/* RIGHT TEXT */}
          <div className="why-right">
            <h3>
               <span className="highlight">Choose Your Session Mode </span>
            </h3>
            <p>
              Amrutam offers you to connect with patients via Instant Chat, Instant Call, or Schedule Video call. Each option offers flexibility and personalized care to suit individual needs.
            </p>
          </div>
        </div>

               {/* ROW 4 */}
        <div className="why-row second-row">
          <div className="why-text-left">
            <h3>Smart Wallet</h3>
            <p>
              We understand the need for seamless transactions. With Amrutam Wallet, you can easily withdraw payments,
               and for your security, a one-time password is sent to your registered mobile number during withdrawals.
            </p>
          </div>

          {/* RIGHT SIDE — Forum Card */}
          <div className="why-right-forum">

            <img
              src={Wallet}
              alt="forum card"
              className="forum-card2"
            />
          </div>
        </div>

        {/* ROW 5 */}
        <div className="why-row">
          {/* LEFT SIDE (Only One Image) */}
          <div className="why-left">

            <img
              src={Free}
              alt="doctor card"
              className="single-left-image"
            />
          </div>

          {/* RIGHT TEXT */}
          <div className="why-right">
            <h3>
              <span className="highlight">FREEFlexible Work Timing </span>
            </h3>
            <p>
             We recognize the importance of managing your time. With the availability toggle in the doctor’s app, 
             you control when patients can book consultations, ensuring a balanced and stress-free practice.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
