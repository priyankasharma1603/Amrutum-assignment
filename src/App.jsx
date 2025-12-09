import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./pages/Home";
import FaqLearnMore from "./pages/Faq-LearnMore"; // ← import your page
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/faq-learn-more" element={<FaqLearnMore />} />
      </Routes>

      <Footer />
    </>
  );
}
