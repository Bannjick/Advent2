import React, { useState } from "react";
import "./EggAdventCalendar.css";
import { background } from "./img/index";
import { eggData } from "./images";
import Modal from "react-modal";

const modalStyle = {
  content: {
    top: "2%",
    left: "50%",
    right: "auto",
    bottom: "2%",
    marginRight: "-50%",
    transform: "translate(-50%, 0)",
    maxWidth: "95%",
  },
};

const buttonStyle = {
  width: "80%",
  padding: "20px 28px",
  fontSize: "1.3rem",
  borderRadius: "14px",
  border: "3px solid #fff",
  color: "#000",
  fontWeight: "700",
  textShadow: "1px 1px 2px rgba(0,0,0,0.4)",
  boxShadow: "0 6px 12px rgba(0,0,0,0.3)",
  cursor: "pointer",
  transition:
    "transform 0.25s ease, box-shadow 0.25s ease, background 0.4s ease",
};
const days = Array.from(Array(24).keys(), (n) => n + 1);

export default function EggAdventCalendar({ goBack }) {
  const [open, setOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);

  function openDay(e, day) {
    const date = new Date(2025, 11, day);
    const today = new Date();
    if (today > date) {
      localStorage.setItem(day, true);
      setSelectedDay(eggData[day]); // use eggData here
      setOpen(true);
    } else {
      e.target.classList.add("Shake");
      setTimeout(() => {
        e.target.classList.remove("Shake");
      }, 300);
    }
  }

  function onCloseModal() {
    setOpen(false);
  }

  return (
    <div className="App">
      <button onClick={goBack} style={{ ...buttonStyle, marginBottom: "20px" }}>
        ⬅️ Tillbaka
      </button>
      <Modal
        ariaHideApp={false}
        isOpen={open}
        onRequestClose={onCloseModal}
        style={modalStyle}
      >
        {selectedDay && (
          <div className="ModalContent">
            <img src={selectedDay.image} alt={selectedDay.title} />
            <h2>{selectedDay.title}</h2>
            <h3>{selectedDay.subtitle}</h3>
            <p>
              <strong>Mer fakta:</strong> {selectedDay.moreFact}
            </p>
            <p>
              <strong>Visste du?</strong> {selectedDay.didYouKnow}
            </p>
          </div>
        )}
        <button className="Button" onClick={onCloseModal}>
          X
        </button>
      </Modal>
      <div className="BgDiv">
        <img className="BgImg" src={background} alt="" />
      </div>
      <div className="GridContainer">
        {days.map((day) => (
          <div
            key={"day-" + day}
            onClick={(e) => openDay(e, day)}
            className={`GridItem ${localStorage[day] ? "Opened" : ""}`}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}
