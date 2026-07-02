// src/Pages/EventConfirmation.jsx

import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./EventConfirmation.css";

function EventConfirmation() {

  const location = useLocation();

  const navigate = useNavigate();

  const booking = location.state;

 React.useEffect(() => {
  const existing = JSON.parse(localStorage.getItem("bookings")) || [];

  const newBooking = {
    type: "event",
    title: booking.title,
    image: booking.image,
    date: booking.date,
    location: booking.location,
    tickets: booking.tickets,
    total: booking.total,
    paymentId: booking.paymentId,
    paid: booking.paid,
  };

  localStorage.setItem(
    "bookings",
    JSON.stringify([...existing, newBooking])
  );
}, []);



const bookingId = React.useMemo(
  () => "EV" + Math.floor(Math.random() * 1000000),
  []
);

  return (

    <div className="event-confirmation-page">

      <div className="event-confirmation-card">

        <h1>
          🎉 Event Booking Confirmed
        </h1>

        <img
          src={booking.image}
          alt={booking.title}
          className="confirm-image"
        />
         <div className="confirm-details">


          <p>
            <strong>Booking ID:</strong>
            <span>{bookingId}</span>
          </p>

          <p>
            <strong>Event:</strong>
            <span>{booking.title}</span>
          </p>

          <p>
            <strong>Date:</strong>
            <span>{booking.date}</span>
          </p>

          <p>
            <strong>Location:</strong>
            <span>{booking.location}</span>
          </p>
          <p>
            <strong>Tickets:</strong>
            <span>{booking.tickets}</span>
          </p>

          <p>
            <strong>Total:</strong>
            <span className="confirm-price">
              ₹{booking.total}
            </span>
          </p>
          <p>
  <strong>Payment ID:</strong>
  <span>{booking.paymentId || "N/A"}</span>
</p>
<p>
  <strong>Status:</strong>
  <span style={{ color: booking.paid ? "green" : "red" }}>
    {booking.paid ? "PAID ✅" : "FAILED ❌"}
  </span>
</p>

        </div>

        <button
          className="event-home-btn"
          onClick={() => navigate("/")}
        >
          Back To Home
        </button>
         </div>

    </div>

  );
}

export default EventConfirmation;