import "../style/Hero.css";
import doctorImg from "../assets/doctor.png";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid">

        <div className="hero-left">
          <p className="welcome">Namaste, Welcome to Amrutam</p>

          <h1 className="title">
            Join Amrutam – <span>Grow Your Practice</span>
          </h1>

          <p className="subtitle">
            Connect with more patients, set your own schedule,  
            and grow your Ayurvedic practice effortlessly.
          </p>

          <button className="join-big-btn">Join Now</button>

          <div className="stats">
            <div>
              <h2>500+</h2>
              <p>Average Active Users</p>
            </div>
            <div className="divider"></div>
            <div>
              <h2>40+</h2>
              <p>Average Daily Free Calls</p>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <img src={doctorImg} alt="Doctors" />
        </div>
      </div>
    </section>
  );
}
