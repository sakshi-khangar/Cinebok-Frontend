// src/Pages/Offers.jsx

import React,
{
useEffect,
useState
}
from "react";

import axios
from "axios";

import "./Offers.css";

function Offers() {

const [
offers,
setOffers
]
=
useState([]);


// LOAD OFFERS

useEffect(()=>{

fetchOffers();

},[]);


const fetchOffers =
async()=>{

try{

const res =
await axios.get(
"http://localhost:8080/api/offers"
);

setOffers(
res.data
);

}
catch(err){

console.log(
err
);

}

};


// COPY COUPON

const copyCode = (code) => {

const input =
document.createElement(
"textarea"
);

input.value =
code;

document.body.appendChild(
input);

input.focus();

input.select();

document.execCommand(
"copy"
);

document.body.removeChild(
input);

alert(
`${code} copied!`
);

};

  return (

    <div className="offers-page">

      <div className="offers-header">

        <h1>
          🔥 Latest Offers
        </h1>

        <p>
          Save more on your movie bookings
        </p>

      </div>

      <div className="offers-container">

        {offers.map((offer) => (

          <div
            key={offer.id}
            className="offer-card"
            style={{
              borderColor: offer.color,
            }}
          >

            <div
              className="offer-top"
              style={{
                background: offer.color,
              }}
            >

              <h2>
                {offer.title}
              </h2>

            </div>

            <div className="offer-body">

              <p className="offer-discount">
                {offer.discount}
              </p>

              <div className="coupon-box">

                <span>
                  {offer.code}
                </span>

                <button
type="button"
className="copy-btn"
onClick={() => copyCode(offer.code)}
>
Copy
</button>

              </div>

              <p className="offer-expiry">
                ⏳ {offer.expiry}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Offers;