import React, { useState } from "react";
import "../style/TestimonialsFAQ.css";

// Import doctor images
import Doc1 from "../assets/doc1.png";
import Doc2 from "../assets/doc1.png";
import Doc3 from "../assets/doc1.png";
import star from "../assets/start.png";

export default function TestimonialsFAQ() {
  const faqData = [
    "What is Amrutam?",
    "How does Amrutam help me grow as a practitioner?",
    "How do I become a part of Amrutam Doctor?",
    "What is Amrutam Global as a platform?",
    "What documents do I need to provide?",
    "Is there a fee to join Amrutam?",
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="testimonials-faq-section">

      {/* Heading */}
      <h2 className="test-title">What other Ayurvedic Doctors are Saying</h2>
      <p className="test-subtitle">
        Trusted by experts — Hear what Ayurvedic doctors say about Amrutam!
      </p>

      {/* Testimonials */}
      <div className="testimonials-container">

        <div className="testimonial-card">
          <div className="doctor-info">
            <img src={Doc1} alt="Doctor" />
            <div>
              <h4>Dr. Pooja Deshmukh,<span className="light">BAMS</span> </h4>
              <span className="stars"><img src={star} alt="star" /></span>
            </div>
          </div>
          <p className="test-text">
          "Amrutam’s formulations stay true to the ancient wisdom of Ayurveda. Their authentic, chemical-free products help restore balance
           and promote holistic well-being. I often recommend them to my patients seeking natural healing."
          </p>
        </div>

        <div className="testimonial-card highlighted">
          <div className="doctor-info">
            <img src={Doc2} alt="Doctor" />
            <div>
              <h4>Dr. Rajesh Iyer, <span className="light">Ayurvedic Practitioner</span></h4>
              <span className="stars"><img src={star} alt="star" /></span>
            </div>
          </div>
          <p className="test-text">
            “"Amrutam beautifully bridges the gap between traditional Ayurveda and modern wellness. Their high-quality ingredients and ethical practices
             make them a trustworthy choice for those looking to embrace a healthier lifestyle."”
          </p>
        </div>

        <div className="testimonial-card">
          <div className="doctor-info">
            <img src={Doc3} alt="Doctor" />
            <div>
              <h4>Dr. Ananya Sharma, <span className="light">BAMS</span></h4>
              <span className="stars"><img src={star} alt="star" /></span>
            </div>
          </div>
          <p className="test-text">
            "As an Ayurvedic doctor, I appreciate Amrutam’s commitment to purity and efficacy. Their herbal blends are thoughtfully crafted, ensuring maximum benefits for mind and body. 
            I’ve personally seen positive results in my patients using their products."
          </p>
        </div>

      </div>

      {/* FAQ Section */}
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <p className="faq-subtitle">
        Find quick answers to common questions to help you navigate the app.
      </p>

      <div className="faq-container">
        {faqData.map((item, index) => (
          <div
            key={index}
            className="faq-item"
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              {item}
              <span className="faq-icon">{openIndex === index ? "-" : "+"}</span>
            </div>

            {openIndex === index && (
              <p className="faq-answer">
                Lorem ipsum placeholder answer. Replace with actual FAQ answer.
              </p>
            )}
          </div>
        ))}
      </div>

      <button className="see-more-btn"><a href="/faq-learn-more" >
       See More
     </a></button>
    </section>
  );
}
