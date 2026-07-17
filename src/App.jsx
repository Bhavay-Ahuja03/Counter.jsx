import React, { useState } from "react";
import "./App.css";
import CustomNavbar from "./Components/CustomNavbar";

function App() {
  const totalSeats = 30;

  const [bookedSeats, setBookedSeats] = useState(0);

  const handleBooking = () => {
    if (bookedSeats < totalSeats) {
      setBookedSeats(bookedSeats + 1);
    }
  };

  const handleCancel = () => {
    if (bookedSeats > 0) {
      setBookedSeats(bookedSeats - 1);
    }
  };

  return (
    <>
      <CustomNavbar />

      <div className="hero">
        <div className="overlay">
          <h1> Welcome to Ahuja Travels</h1>

          <p>Travel Smart, Travel Safe With Ahuja Travels</p>
        </div>
      </div>

      <div className="details">

        <h3>Total Seats : {totalSeats}</h3>

        <h3>Booked Seats : {bookedSeats}</h3>

        <h3>Remaining Seats : {totalSeats - bookedSeats}</h3>

      </div>

      <div className="buttons">

        <button
          className="book"
          onClick={handleBooking}
        >
          Book Seat
        </button>

        <button
          className="cancel"
          onClick={handleCancel}
        >
          Cancel Seat
        </button>

      </div>
    </>
  );
}

export default App;


