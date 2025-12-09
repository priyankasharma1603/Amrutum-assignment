import React from "react";
import "../style/ConnectSection.css";
import connectImage from "../assets/connect-image.png"; // replace with your image

export default function ConnectSection() {
  return (
    <section className="connect-section">
      <h2 className="connect-title">Let’s Connect</h2>
      <p className="connect-subtext">
        We’re here to help you on your wellness journey. Reach out to us for any questions,
        product inquiries, or personalized advice.
      </p>

      <div className="connect-container">
        {/* LEFT IMAGE */}
        <div className="connect-image-box">
          <img src={connectImage} alt="Herbal ingredients" />
        </div>

        {/* RIGHT FORM */}
        <div className="connect-form-box">
          <form>
            <div className="two-inputs">
              <div className="input-group">
                <label>Your Name</label>
                <input type="text" placeholder="Vikas Kumar" />
              </div>

              <div className="input-group">
                <label>Your Contact Number</label>
                <input type="text" placeholder="8743414476" />
              </div>
            </div>

            <div className="input-group">
              <label>Your Email</label>
              <input type="email" placeholder="vikass@gmail.com" />
            </div>
<div className="input-group">
  <label>Message (Optional)</label>
  <textarea
    placeholder="I want to On-board as a Doctor"
    className="message-box"
  ></textarea>
</div>


            <button className="send-btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
