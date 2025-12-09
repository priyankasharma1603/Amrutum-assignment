import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../style/Footer.css";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-left">
        <img src={logo} alt="Amrutam Logo" className="logo-img" />


          <h4 className="footer-heading">Get in touch</h4>

          <p>support@amrutam.global</p>
          <p>
            Amrutam Pharmaceuticals Pvt Ltd., <br />
            chitragupt ganj, Nai Sadak, Lashkar, <br />
            Gwalior – 474001
          </p>
          <p>+91 9713711999</p>
        </div>

        {/* CENTER */}
        <div className="footer-middle">
          <h4 className="footer-heading">Information</h4>
          <p>About Us</p>
          <p>Terms and Conditions</p>
          <p>Privacy Policy</p>
          <p>Privacy Policy for Mobile App</p>
          <p>Shipping and Return Policy</p>
          <p>International Delivery</p>
          <p>For Business, Hotels and Resorts</p>
        </div>

        {/* RIGHT */}
        <div className="footer-right">
          <h4 className="footer-heading">Follow Us</h4>

          <div className="social-icons">
            <FontAwesomeIcon icon={["fab", "facebook-f"]} />
            <FontAwesomeIcon icon={["fab", "instagram"]} />
            <FontAwesomeIcon icon={["fab", "youtube"]} />
            <FontAwesomeIcon icon={["fab", "twitter"]} />
            <FontAwesomeIcon icon={["fab", "linkedin-in"]} />
            <FontAwesomeIcon icon={["fab", "pinterest-p"]} />
          </div>
        </div>

      </div>
    </footer>
  );
}
