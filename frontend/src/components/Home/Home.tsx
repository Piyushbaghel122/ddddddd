import { useState } from "react";
import { Link } from "react-router-dom";
import ProfileMenu from "../Profile/ProfileMenu";
import "./home.scss";

const rooms = ["Room 01", "Room 02", "Room 03"];

export default function Home() {
  const [activeRoom, setActiveRoom] = useState("Room 01");
  const [lightsOn, setLightsOn] = useState(true);
  const [reminderOn, setReminderOn] = useState(true);

  return (
    <main className={`lumora-page ${lightsOn ? "lights-on" : ""}`}>
      <section className="lumora-shell">
        <header className="lumora-header">
          <a className="lumora-logo" href="/" aria-label="Lumora home">
            <span>✦</span>
            LUMORA
          </a>

          <nav aria-label="Main navigation">
            <Link className="active" to="/">
              Home
            </Link>
            <Link to="/courses">Courses</Link>
            <a href="#security">Bootcamp</a>
            <Link to="/request-callback">Request Callback</Link>
          </nav>

          <label className="lumora-search">
            <span>⌕</span>
            <input placeholder="Search" type="search" />
          </label>

          <ProfileMenu />
        </header>

        <div className="room-tabs" aria-label="Select room">
          {rooms.map((room) => (
            <button
              className={activeRoom === room ? "active" : ""}
              key={room}
              onClick={() => setActiveRoom(room)}
              type="button"
            >
              {room}
            </button>
          ))}
        </div>

        <section className="smart-hero" id="smart-home">
          <div className={`hero-room room-${rooms.indexOf(activeRoom) + 1}`} />
          <div className="smart-hero-copy">
            <h1>
              YOUR SMART
              <br />
              HOME, YOUR WAY.
            </h1>
            <button type="button">
              View video <span>▶</span>
            </button>
          </div>

          <div className="camera-card">
            <span className="camera-preview" />
            <div>
              <small>Camera</small>
              <strong>Camera security 01</strong>
              <small>12:00 - 5:00</small>
            </div>
          </div>

          <button className="hero-next" type="button" aria-label="Next room">
            ›
          </button>
        </section>

        <section className="dashboard-row">
          <article className="lock-card">
            <div className="lock-art" />
            <div className="lock-copy">
              <p>
                Smart Lock
                <br />
                remember security
                <br />
                <strong>passwords</strong>
              </p>
              <div>
                <button
                  className={reminderOn ? "active" : ""}
                  onClick={() => setReminderOn((value) => !value)}
                  type="button"
                  aria-label="Toggle lock reminder"
                >
                  ●
                </button>
                <span>›››</span>
                <button type="button" aria-label="Lock settings">
                  ●
                </button>
              </div>
            </div>
          </article>

          <article className="security-card" id="security">
            <div className="security-copy">
              <strong>75%</strong>
              <p>
                Without needing to remember passwords att.
                <br />
                security codes
              </p>
              <button type="button" aria-label="Edit security">
                ↗
              </button>
            </div>
            <div className="security-art" />
          </article>

          <article className="lighting-card">
            <div className="bedroom-art" />
            <button
              className="light-point point-one"
              onClick={() => setLightsOn((value) => !value)}
              type="button"
              aria-label="Toggle ceiling light"
            >
              +
            </button>
            <button
              className="light-point point-two"
              onClick={() => setLightsOn((value) => !value)}
              type="button"
              aria-label="Toggle wall light"
            >
              +
            </button>
            <button
              className="light-point point-three"
              onClick={() => setLightsOn((value) => !value)}
              type="button"
              aria-label="Toggle floor light"
            >
              +
            </button>
            <button
              className="view-room"
              onClick={() => setLightsOn((value) => !value)}
              type="button"
            >
              {lightsOn ? "Lights on" : "Lights off"}
            </button>
          </article>
        </section>
      </section>
    </main>
  );
}
