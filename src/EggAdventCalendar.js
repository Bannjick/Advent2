import React, { useState, useEffect, useRef } from "react";
import "./EggAdventCalendar.css";
import { background } from "./img/index";
import { eggData } from "./images";
import Modal from "react-modal";
import eggIcon from "./images/egg.png";
import crackedEggIcon from "./images/cracked-egg.png";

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
  width: "100%",
  padding: "18px 28px",
  fontSize: "1.4rem",
  borderRadius: "18px",
  border: "1px solid #000",
  background: "linear-gradient(135deg, #ffa4a4ff, #0a9900ff)",
  fontWeight: "700",
  textShadow: "1px 1px 2px rgba(255,255,255,0.6)",
  boxShadow: "0 8px 16px rgba(0,0,0,0.25)",
  cursor: "pointer",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
};

const days = Array.from({ length: 24 }, (_, i) => i + 1);

function Egg({ day, isOpened, onClick }) {
  const eggRef = useRef(null);

  function handleClick(e) {
    const canOpen = new Date() > new Date(2025, 11, day);
    if (canOpen) {
      onClick(e, day);
    } else {
      if (eggRef.current) {
        eggRef.current.classList.add("ShakeEgg");
        setTimeout(() => {
          eggRef.current.classList.remove("ShakeEgg");
        }, 300);
      }
    }
  }

  return (
    <div
      ref={eggRef}
      className={`EggItem ${isOpened ? "EggOpened" : ""}`}
      onClick={handleClick}
      role="button"
      tabIndex="0"
    >
      <img
        src={isOpened ? crackedEggIcon : eggIcon}
        alt={`Egg ${day}`}
        className="EggImg"
        loading="lazy"
      />
      <span className="EggNumber">{day}</span>
    </div>
  );
}

export default function EggAdventCalendar({ goBack }) {
  const [open, setOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const [openedDays, setOpenedDays] = useState([]);

  useEffect(() => {
    const opened = days.filter((day) => localStorage.getItem("egg" + day));
    setOpenedDays(opened);
  }, []);

  function onCloseModal() {
    setOpen(false);
  }

  function openDay(e, day) {
    localStorage.setItem("egg" + day, true);
    setSelectedDay(eggData[day]);
    setOpen(true);
    setOpenedDays((prev) => [...prev, day]);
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

      <div className="EggContainer">
        {days.map((day) => (
          <Egg
            key={day}
            day={day}
            isOpened={openedDays.includes(day)}
            onClick={openDay}
          />
        ))}
      </div>
    </div>
  );
}
