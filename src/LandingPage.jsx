import { useState } from "react"
import "./LandingPage.css"

export default function LandingPage() {
  const [page, setPage] = useState("home")

  return (
    <div className="main-container">
      {page === "home" && (
        <div className="landing">
          <header className="header">
            <h1>Smart Parking System</h1>
            <p>Find, Reserve & Manage Your Parking with Ease 🚗</p>
          </header>

          <section className="intro">
            <h2>Why Choose Smart Parking?</h2>
            <p>
              Say goodbye to endless parking struggles! Our Smart Parking System
              uses real-time IoT sensors, secure logins, and digital payments to
              make parking effortless, efficient, and eco-friendly.
            </p>
          </section>

          <section className="features">
            <h2>Core Features</h2>
            <div className="features-grid">
              <div className="feature-card">✔ Real-time availability</div>
              <div className="feature-card">✔ Secure user accounts</div>
              <div className="feature-card">✔ Vehicle registration</div>
              <div className="feature-card">✔ Digital payments</div>
              <div className="feature-card">✔ Mobile & Web access</div>
            </div>
          </section>

          <div className="actions">
            <button onClick={() => setPage("details")}>Learn More</button>
            <button className="secondary" onClick={() => alert("Redirect to Sign Up/Sign In")}>
              Get Started
            </button>
          </div>
        </div>
      )}

      {page === "details" && (
        <div className="details">
          <button className="back-btn" onClick={() => setPage("home")}>
            ⬅ Back
          </button>
          <h2>How It Works</h2>
          <p>
            The Smart Parking System integrates sensors and real-time data to
            simplify your parking experience. Here’s how it works:
          </p>
          <ol>
            <li>Create your account & log in securely.</li>
            <li>Register your vehicle and permits.</li>
            <li>Check available spots near you.</li>
            <li>Reserve your parking in advance.</li>
            <li>Pay digitally with ease.</li>
          </ol>

          <h3>Benefits</h3>
          <div className="benefits-grid">
            <div>⏱ Save time finding parking</div>
            <div>🌱 Reduce fuel & pollution</div>
            <div>🔒 Safe & transparent system</div>
            <div>📱 Works on any device</div>
            <div>💳 Supports digital payments</div>
          </div>

          <h3>Future Enhancements</h3>
          <p>
            Upcoming features include AI-based parking predictions, automatic
            license plate recognition (ALPR), and integration with smart city
            infrastructure for seamless urban mobility.
          </p>
        </div>
      )}
    </div> 
  )
}
