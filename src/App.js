// App.js
import { useState } from "react";
import { bgImg } from "./img/bg.jpeg";
import NissarnasAdventCalendar from "./NissarnasAdventCalendar";
import EggAdventCalendar from "./EggAdventCalendar";

export default function App() {
  const [view, setView] = useState(null);

  const buttonStyle = {
    width: "80%",
    padding: "20px 28px",
    fontSize: "1.3rem",
    borderRadius: "14px",
    border: "1px solid #fff",
    margin: 10,
    color: "#000",
    fontWeight: "700",
    textShadow: "1px 1px 2px rgba(0,0,0,0.4)",
    boxShadow: "0 6px 12px rgba(0,0,0,0.3)",
    cursor: "pointer",
    transition:
      "transform 0.25s ease, box-shadow 0.25s ease, background 0.4s ease",
  };

  const buttonHover = {
    boxShadow: "0 10px 18px rgba(0,0,0,0.35)",
  };

  return (
    <div
      style={{
        minHeight: "96vh",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "20px",
      }}
    >
      {!view && (
        <>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
            🎅 God Jul 🎄
          </h1>
          <p style={{ marginBottom: "30px", fontSize: "1.2rem" }}>
            Välj ditt juliga äventyr!
          </p>

          <button
            style={buttonStyle}
            onMouseOver={(e) => Object.assign(e.target.style, buttonHover)}
            onMouseOut={(e) => Object.assign(e.target.style, buttonStyle)}
            onClick={() => setView("other")}
          >
            ❄️ Dinokalendern
          </button>

          <button
            style={buttonStyle}
            onMouseOver={(e) => Object.assign(e.target.style, buttonHover)}
            onMouseOut={(e) => Object.assign(e.target.style, buttonStyle)}
            onClick={() => setView("calendar")}
          >
            🎁 Nissarnas djurkalender
          </button>
        </>
      )}

      {view === "calendar" && (
        <NissarnasAdventCalendar goBack={() => setView(null)} />
      )}
      {view === "other" && <EggAdventCalendar goBack={() => setView(null)} />}
    </div>
  );
}
