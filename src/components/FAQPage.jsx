import React, { useState } from "react";
import "../style/FAQPage.css";
import search from "../assets/search.svg";

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState("Consultation");
  const [openIndex, setOpenIndex] = useState(null);

  const tabs = ["Consultation", "Wallet", "Forum", "Shop"];

  const faqList = [
    {
      q: "What types of consultations are available?",
      a: "We provide three types of consultations – video, instant call and chat consultation."
    },
    { q: "Can I get refund for the wallet money?", a: "Refund can be initiated only under specific cases." },
    { q: "What is the Amrutam Forum?", a: "A community platform for discussion & learning." },
    { q: "Can I pause the audio consultation?", a: "No, currently audio sessions cannot be paused." },
    { q: "Is there a minimum duration for an audio consultation?", a: "Minimum duration is 10 minutes." },
    { q: "Can I get refund for the wallet money?", a: "Duplicate question - but keeping for UI demo." },
    { q: "What is the Amrutam Forum?", a: "Duplicate question - UI purpose." }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-page">

      {/* Header Background Section */}
      <div className="faq-header">
        <h1>FAQ</h1>

        {/* Search bar */}
        <div className="faq-search-wrapper">
          <input
            type="text"
            placeholder="Search for any queries that you have"
            className="faq-search"
          />
          <span className="faq-search-icon"><img src={search} alt="search" /></span>
        </div>
      </div>

      {/* Tabs */}
      <div className="faq-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`faq-tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
            {activeTab === tab && <div className="faq-tab-underline"></div>}
          </button>
        ))}
      </div>

      {/* FAQ List */}
      <div className="faq-list">
        {faqList.map((item, index) => (
          <div key={index} className="faq-item" onClick={() => toggleFAQ(index)}>
            <div className="faq-question">
              {item.q}
              <span className="faq-icon">
                {openIndex === index ? "▴" : "▾"}
              </span>
            </div>

            {openIndex === index && (
              <p className="faq-answer">{item.a}</p>
            )}
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="faq-load-more-wrapper">
        <button className="faq-load-more">
          Load More →
        </button>
      </div>

    </div>
  );
}
