import React, { useState } from "react";
import "./home.css"; // Move your CSS here

function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [matchResult, setMatchResult] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const interestsMap = {
    "🎨 Arts & Creativity": { committee: "Culture Committee", description: "Perfect for expressing your creative side!" },
    "⚽ Sports & Fitness": { committee: "Sports Committee", description: "Great choice for staying active and healthy!" },
    "📚 Academic Excellence": { committee: "Academic Committee", description: "Ideal for those passionate about learning!" },
    "💻 Technology": { committee: "Technical Committee", description: "Perfect for tech enthusiasts and innovators!" },
    "🎉 Event Planning": { committee: "Events Committee", description: "Great for organizing amazing experiences!" },
    "📱 Social Media": { committee: "Media Committee", description: "Perfect for digital storytellers!" },
    "🤝 Networking": { committee: "Social Committee", description: "Ideal for building connections!" },
    "🌍 Environment": { committee: "Environment Committee", description: "Perfect for making the world greener!" },
    "💰 Finance & Budget": { committee: "Finance Committee", description: "Great for financial management skills!" },
    "✍️ Writing": { committee: "Media Committee", description: "Perfect for content creators!" },
    "🎭 Performance": { committee: "Culture Committee", description: "Ideal for performers and artists!" },
    "📸 Photography": { committee: "Media Committee", description: "Perfect for visual storytellers!" },
  };

  const toggleInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const findMatch = () => {
    if (selectedInterests.length === 0) {
      alert("Please select at least one interest!");
      return;
    }
    const firstInterest = selectedInterests[0];
    setMatchResult(interestsMap[firstInterest] || { committee: "Social Committee", description: "A great all-around choice!" });
  };

  return (
    <div>
      {/* Navigation */}
      <nav>
        <div className="nav-container">
          <div className="logo">CommitteHub</div>
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
            <li>
              <a className={activeSection === "home" ? "active" : ""} onClick={() => setActiveSection("home")}>Home</a>
            </li>
            <li>
              <a className={activeSection === "events" ? "active" : ""} onClick={() => setActiveSection("events")}>Events</a>
            </li>
            <li>
              <a className={activeSection === "match" ? "active" : ""} onClick={() => setActiveSection("match")}>Your Match</a>
            </li>
          </ul>
        </div>
      </nav>

      <div className="container">
        {/* Committees Section */}
        {activeSection === "home" && (
          <section id="home">
            <h1>Our Committees</h1>
            <div className="committees-grid">
              <div className="committee-box">
                <div className="logo-container">🎭</div>
                <div className="committee-name">Culture Committee</div>
                <div className="committee-description">Arts & Traditions</div>
              </div>
              <div className="committee-box">
                <div className="logo-container">⚽</div>
                <div className="committee-name">Sports Committee</div>
                <div className="committee-description">Athletics & Wellness</div>
              </div>
                  <div className="committee-box">
                    <div className="logo-container">🎓</div>
                    <div className="committee-name">Academic Committee</div>
                    <div className="committee-description">Learning & Excellence</div>
                </div>

                <div className="committee-box">
                    <div className="logo-container">💻</div>
                    <div className="committee-name">Technical Committee</div>
                    <div className="committee-description">Innovation & Technology</div>
                </div>

                <div className="committee-box">
                    <div className="logo-container">🎪</div>
                    <div className="committee-name">Events Committee</div>
                    <div className="committee-description">Planning & Coordination</div>
                </div>

                <div className="committee-box">
                    <div className="logo-container">📢</div>
                    <div className="committee-name">Media Committee</div>
                    <div className="committee-description">Communication & Outreach</div>
                </div>

                <div className="committee-box">
                    <div className="logo-container">🤝</div>
                    <div className="committee-name">Social Committee</div>
                    <div className="committee-description">Community & Networking</div>
                </div>

                <div className="committee-box">
                    <div className="logo-container">🌱</div>
                    <div className="committee-name">Environment Committee</div>
                    <div className="committee-description">Sustainability & Green</div>
                </div>

                <div className="committee-box">
                    <div className="logo-container">💼</div>
                    <div className="committee-name">Finance Committee</div>
                    <div class="committee-description">Budget & Resources</div>
                </div>
              {/* Add other committees similarly */}
            </div>
          </section>
        )}

        {/* Events Section */}
        {activeSection === "events" && (
          <section id="events">
            <h1>Upcoming Events</h1>
            {/* Add your event cards here */}
             <div class="events-grid">
                <div class="event-card">
                    <div class="event-header">
                        <div class="event-date">Feb 15</div>
                        <div>2026</div>
                    </div>
                    <div className="event-body">
                        <div className="event-title">Annual Cultural Festival</div>
                        <div className="event-details">📍 Main Auditorium</div>
                        <div className="event-details">🕐 10:00 AM - 6:00 PM</div>
                        <div className="event-details">Celebrate diversity through music, dance, and food from around the world</div>
                        <span className="event-committee">Culture Committee</span>
                    </div>
                </div>

                <div class="event-card">
                    <div class="event-header">
                        <div class="event-date">Feb 20</div>
                        <div>2026</div>
                    </div>
                    <div class="event-body">
                        <div class="event-title">Inter-College Sports Meet</div>
                        <div class="event-details">📍 Sports Complex</div>
                        <div class="event-details">🕐 8:00 AM - 5:00 PM</div>
                        <div class="event-details">Compete in basketball, football, athletics and more</div>
                        <span class="event-committee">Sports Committee</span>
                    </div>
                </div>

                <div class="event-card">
                    <div class="event-header">
                        <div class="event-date">Feb 25</div>
                        <div>2026</div>
                    </div>
                    <div class="event-body">
                        <div class="event-title">Tech Innovation Summit</div>
                        <div class="event-details">📍 Conference Hall</div>
                        <div class="event-details">🕐 9:00 AM - 4:00 PM</div>
                        <div class="event-details">Showcase projects, attend workshops, and network with tech leaders</div>
                        <span class="event-committee">Technical Committee</span>
                    </div>
                </div>

                <div class="event-card">
                    <div class="event-header">
                        <div class="event-date">Mar 05</div>
                        <div>2026</div>
                    </div>
                    <div class="event-body">
                        <div class="event-title">Academic Excellence Awards</div>
                        <div class="event-details">📍 Grand Hall</div>
                        <div class="event-details">🕐 3:00 PM - 6:00 PM</div>
                        <div class="event-details">Recognizing outstanding academic achievements</div>
                        <span class="event-committee">Academic Committee</span>
                    </div>
                </div>

                <div class="event-card">
                    <div class="event-header">
                        <div class="event-date">Mar 10</div>
                        <div>2026</div>
                    </div>
                    <div class="event-body">
                        <div class="event-title">Green Campus Initiative</div>
                        <div class="event-details">📍 Campus Grounds</div>
                        <div class="event-details">🕐 7:00 AM - 12:00 PM</div>
                        <div class="event-details">Tree plantation drive and eco-awareness campaign</div>
                        <span class="event-committee">Environment Committee</span>
                    </div>
                </div>

                <div class="event-card">
                    <div class="event-header">
                        <div class="event-date">Mar 15</div>
                        <div>2026</div>
                    </div>
                    <div class="event-body">
                        <div class="event-title">Spring Social Mixer</div>
                        <div class="event-details">📍 Student Lounge</div>
                        <div class="event-details">🕐 5:00 PM - 9:00 PM</div>
                        <div class="event-details">Network, games, music, and refreshments</div>
                        <span class="event-committee">Social Committee</span>
                    </div>
                </div>
            </div>
        
          </section>
        )}

        {/* Match Section */}
        {activeSection === "match" && (
          <section id="match">
            <h1>Find Your Committee Match</h1>
            <div className="interests-grid">
              {Object.keys(interestsMap).map((interest) => (
                <div
                  key={interest}
                  className={`interest-tag ${selectedInterests.includes(interest) ? "selected" : ""}`}
                  onClick={() => toggleInterest(interest)}
                >
                  {interest}
                </div>
              ))}
            </div>
            <button className="match-button" onClick={findMatch}>
              Find My Match!
            </button>
            {matchResult && (
              <div className="match-result show">
                <h3>✨ Your Perfect Match!</h3>
                <div className="matched-committee">{matchResult.committee}</div>
                <p>{matchResult.description}</p>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

export default Home;
