// src/Pages/AdminOffers.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminMovies.css";

const AdminOffers = () => {

const navigate = useNavigate();

const [offers, setOffers] = useState([]);

const [title, setTitle] = useState("");
const [code, setCode] = useState("");
const [discount, setDiscount] = useState("");
const [expiry, setExpiry] = useState("");
const [color, setColor] =
useState("#ff4d6d");

const [editId, setEditId] =
useState(null);


// LOAD OFFERS
const fetchOffers = async () => {

try {

const res =
await axios.get(
"http://localhost:8080/api/offers"
);

setOffers(res.data);

}

catch (err) {

console.log(err);

}

};


// PAGE LOAD
useEffect(() => {

fetchOffers();

}, []);


// ADD / UPDATE
const handleAddOrUpdateOffer =
async () => {

if (
!title ||
!code ||
!discount ||
!expiry
) {

alert("Fill all fields");

return;

}

const data = {

title,
code,
discount,
expiry,
color

};

try {

if (editId) {

await axios.put(
`http://localhost:8080/api/offers/${editId}`,
data
);

alert(
"Offer Updated ✅"
);

}

else {

await axios.post(
"http://localhost:8080/api/offers",
data
);

alert(
"Offer Added ✅"
);

}

fetchOffers();

setTitle("");
setCode("");
setDiscount("");
setExpiry("");
setColor("#ff4d6d");
setEditId(null);

}

catch (err) {

console.log(err);

alert(
"Failed to save offer"
);

}

};


// DELETE
const handleDeleteOffer =
async (id) => {

try {

await axios.delete(
`http://localhost:8080/api/offers/${id}`
);

fetchOffers();

}

catch (err) {

console.log(err);

}

};


// EDIT
const handleEditOffer =
(offer) => {

setEditId(
offer.id
);

setTitle(
offer.title
);

setCode(
offer.code
);

setDiscount(
offer.discount
);

setExpiry(
offer.expiry
);

setColor(
offer.color
);

};
  return (

    <div className="admin-container">

      {/* HEADER */}

      <div className="admin-header">

        <h1 className="admin-title">
          🔥 Manage Offers
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="back-btn"
        >
          Back
        </button>

      </div>

      {/* FORM */}

      <div className="form-container">

        <div className="form-grid">

          <input
            type="text"
            placeholder="Offer Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="form-input input-medium"
          />

          <input
            type="text"
            placeholder="Coupon Code"
            value={code}
            onChange={(e) =>
              setCode(e.target.value.toUpperCase())
            }
            className="form-input"
          />

          <input
            type="text"
            placeholder="Discount Details"
            value={discount}
            onChange={(e) =>
              setDiscount(e.target.value)
            }
            className="form-input input-large"
          />

          <input
            type="text"
            placeholder="Expiry"
            value={expiry}
            onChange={(e) =>
              setExpiry(e.target.value)
            }
            className="form-input"
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >

            <label
              style={{
                fontWeight: "600",
                color: "var(--text)",
              }}
            >
              Color
            </label>

            <input
              type="color"
              value={color}
              onChange={(e) =>
                setColor(e.target.value)
              }
              style={{
                width: "50px",
                height: "40px",
                border: "none",
                background: "transparent",
                cursor: "pointer",
              }}
            />

          </div>

          <button
            onClick={handleAddOrUpdateOffer}
            className="add-btn"
          >
            {editId
              ? "Update Offer"
              : "Add Offer"}
          </button>

        </div>

      </div>

      {/* OFFERS */}

      <h2 className="section-title">
        Added Offers
      </h2>

      {offers.length === 0 ? (

        <p>No offers added</p>

      ) : (

        <div className="movies-grid">

          {offers.map((offer) => (

            <div
              key={offer.id}
              className="movie-card"
              style={{
                borderTop: `5px solid ${offer.color}`,
              }}
            >

              <div className="movie-info">

                <h3 className="movie-title">
                  {offer.title}
                </h3>

                <p className="movie-meta">
                  🎟 Code: {offer.code}
                </p>

                <p className="movie-meta">
                  💰 {offer.discount}
                </p>

                <p className="movie-meta">
                  ⏳ {offer.expiry}
                </p>

                <div className="button-group">

                  <button
                    onClick={() =>
                      handleEditOffer(offer)
                    }
                    className="edit-btn"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDeleteOffer(offer.id)
                    }
                    className="delete-btn"
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );
};

export default AdminOffers;