// // src/Pages/Confirmation.jsx

// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./Confirmation.css";

// const Confirmation = () => {

//   const location = useLocation();

//   const navigate = useNavigate();
//   const [loading,setLoading]=useState(false);
//   const loadScript=(src)=>{

// return new Promise((resolve)=>{

// const script=
// document.createElement(
// "script"
// );

// script.src=src;

// script.onload=
// ()=>resolve(true);

// document.body.appendChild(
// script
// );

// });

// };

// const payNow=async()=>{

// setLoading(true);

// await loadScript(
// "https://checkout.razorpay.com/v1/checkout.js"
// );

// try{

// const order=
// await axios.post(
// "http://localhost:8080/payment/create",
// {
// amount:finalTotal
// }
// );

// const data=
// order.data;

// const options={

// key:data.key,

// amount:data.order.amount,

// currency:"INR",

// order_id:data.order.id,

// name:"CineBook",

// description:"Movie Ticket",

// modal:{
// ondismiss:function(){
// setLoading(false);
// }
// },

// handler:async function(){

// try{

// await Promise.all(

// selectedSeats.map(
// seat=>

// axios.post(
// "http://localhost:8080/api/bookings",
// {

// theaterId,

// showTime:time,

// seatNumber:seat

// }

// )

// )

// );

// alert(
// "Payment Success!"
// );

// setLoading(false);

// window.print();

// }
// catch{

// setLoading(false);

// alert(
// "Booking failed"
// );

// }

// }

// };

// new window
// .Razorpay(
// options
// )
// .open();

// }
// catch(error){

// console.log(error);

// setLoading(false);

// alert("Payment failed");

// }

// setLoading(false);

// };

//   // ✅ GET DATA
//   const bookingData = location.state;

//   // ✅ Redirect if no data
//   if (!bookingData) {
//     navigate("/");
//     return null;
//   }

// const {
// movie,
// theater,
// theaterId,
// city,
// time,
// selectedSeats,
// total
// }=bookingData;

//   // ✅ Movie Name Fix
//   const movieName =
//     typeof movie === "object"
//       ? movie.title || movie.name
//       : movie;

//   // ✅ Booking ID
//   const bookingId =
//     "BK" + Math.floor(Math.random() * 1000000);

//   // ✅ Date
//   const date =
//     new Date().toLocaleString();

//   // ✅ COUPON STATES
//   const [coupon, setCoupon] = useState("");

//   const [discount, setDiscount] = useState(0);

//   const [appliedCoupon, setAppliedCoupon] = useState("");

//   // ✅ APPLY COUPON
//   const applyCoupon = () => {

//     const code = coupon.toUpperCase();

//     if (appliedCoupon) {
//       alert("Coupon already applied!");
//       return;
//     }

//     if (code === "FIRST50") {
//       setDiscount(50);
//       setAppliedCoupon(code);
//       alert("₹50 Discount Applied!");
//     }

//     else if (code === "HDFC20") {
//       setDiscount(100);
//       setAppliedCoupon(code);
//       alert("₹100 Cashback Applied!");
//     }

//     else if (code === "COMBO99") {
//       setDiscount(80);
//       setAppliedCoupon(code);
//       alert("Snack Combo Discount Applied!");
//     }

//     else if (code === "BOGO") {
//       setDiscount(150);
//       setAppliedCoupon(code);
//       alert("Buy 1 Get 1 Offer Applied!");
//     }

//     else if (code === "UPI100") {
//       setDiscount(100);
//       setAppliedCoupon(code);
//       alert("UPI Cashback Applied!");
//     }

//     else {
//       alert("Invalid Coupon Code");
//     }

//   };

//   // ✅ FINAL PRICE
//   const finalTotal = total - discount;

//   return (

//     <div className="confirmation-container">

//       <div className="confirmation-card">

//         <h2 className="success-text">
//           🎉 Booking Confirmed!
//         </h2>

//         {/* COUPON SECTION */}

//         <div className="coupon-section">

//           <h3>
//             🎁 Apply Offer Coupon
//           </h3>

//           <div className="coupon-box">

//             <input
//               type="text"
//               placeholder="Enter Coupon Code"
//               value={coupon}
//               onChange={(e) => setCoupon(e.target.value)}
//               className="coupon-input"
//             />

//             <button
//               className="apply-btn"
//               onClick={applyCoupon}
//             >
//               Apply
//             </button>

//           </div>

//           {appliedCoupon && (
//             <p className="coupon-success">
//               ✅ Coupon Applied:
//               <strong> {appliedCoupon}</strong>
//             </p>
//           )}

//         </div>

//         {/* TICKET DETAILS */}

//         <div className="ticket-details">

//           <p>
//             <strong>Booking ID:</strong>
//             <span>{bookingId}</span>
//           </p>

//           <p>
//             <strong>Movie:</strong>
//             <span>{movieName}</span>
//           </p>

//           <p>
//             <strong>Theater:</strong>
//             <span>{theater}</span>
//           </p>

//           <p>
//             <strong>City:</strong>
//             <span>{city}</span>
//           </p>

//           <p>
//             <strong>Date:</strong>
//             <span>{date}</span>
//           </p>

//           <p>
//             <strong>Show Time:</strong>
//             <span>{time}</span>
//           </p>

//           <p>
//             <strong>Seats:</strong>
//             <span className="seats-value">
//               {selectedSeats?.join(", ")}
//             </span>
//           </p>

//           <p>
//             <strong>Original Amount:</strong>
//             <span>₹{total}</span>
//           </p>

//           <p>
//             <strong>Discount:</strong>
//             <span className="discount-price">
//               - ₹{discount}
//             </span>
//           </p>

//           <p className="total-amount">
//             <strong>Final Amount:</strong>
//             <strong>₹{finalTotal}</strong>
//           </p>

//         </div>

//         {/* BUTTONS */}

//         <div className="confirmation-buttons">

//           <button
//             className="home-btn"
//             onClick={() => navigate("/")}
//           >
//             Back To Home
//           </button>

//          <button
// className="download-btn"
// onClick={payNow}
// disabled={loading}
// >

// {
// loading
// ?
// "Opening Payment..."
// :
// "💳 Pay Now"
// }

// </button>

//         </div>

//       </div>

//     </div>

//   );
// };

// export default Confirmation;

// src/Pages/Confirmation.jsx

import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Confirmation.css";

const Confirmation = () => {

const location = useLocation();

const navigate = useNavigate();

const bookingData = location.state;

const [loading,setLoading]=useState(false);

const [coupon,setCoupon]=useState("");

const [discount,setDiscount]=useState(0);

const [appliedCoupon,setAppliedCoupon]=
useState("");

if(!bookingData){

navigate("/");

return null;

}

const{

movie,
theater,
theaterId,
city,
time,
selectedSeats,
total

}=bookingData;

const movieName=

typeof movie==="object"
?
movie.title||
movie.name
:
movie;

const bookingId=
"BK"+
Math.floor(
Math.random()*1000000
);

const date=
new Date()
.toLocaleString();

const finalTotal =
Math.max(
0,
total-discount
);

const applyCoupon = async () => {

const code =
coupon
.trim()
.toUpperCase();

if (appliedCoupon) {

alert(
"Coupon already applied"
);

return;

}

try {

const res =
await axios.get(
"http://localhost:8080/api/offers"
);

const offer =
res.data.find(
(o)=>
o.code
.toUpperCase()===code
);

if(!offer){

alert(
"Invalid Coupon"
);

return;

}

// discount extract
const amount =
parseInt(
offer.discount
.replace(/[^\d]/g,"")
) || 0;

setDiscount(
Math.min(
amount,
total
)
);

setAppliedCoupon(
offer.code
);

alert(
`${offer.discount} Applied`
);

}

catch(err){

console.log(err);

alert(
"Offer loading failed"
);

}

};

const loadScript=
(src)=>{

return new Promise(
(resolve)=>{

const script=
document.createElement(
"script"
);

script.src=
src;

script.onload=
()=>resolve(true);

script.onerror=
()=>resolve(false);

document.body
.appendChild(
script
);

}

);

};

const payNow=
async()=>{

setLoading(
true
);

const loaded=
await loadScript(
"https://checkout.razorpay.com/v1/checkout.js"
);

if(!loaded){

alert(
"Razorpay failed to load"
);

setLoading(
false
);

return;

}

try{

const res=
await axios.post(
"http://localhost:8080/payment/create",
{
amount:
finalTotal
}
);

console.log(
res.data
);

const data=
res.data;

if(
!data||
!data.id
){

alert(
"Order creation failed"
);

setLoading(
false
);

return;

}

const options={

key:
data.key,

amount:
data.amount,

currency:
"INR",

order_id:
data.id,

name:
"CineBook",

description:
"Movie Ticket",

handler: async function () {

try {

await Promise.all(

selectedSeats.map((seat) =>
axios.post(
"http://localhost:8080/api/bookings",
{
theaterId,
showTime: time,
seatNumber: seat
}
)

)

);

// save booking after payment success
const booking = {

bookingId,

movieTitle: movieName,

theater,

city,

date,

time,

seats: [...selectedSeats],

total: Number(finalTotal),

paymentStatus: "SUCCESS"

};

const bookings =
JSON.parse(
localStorage.getItem("bookings") || "[]"
);

bookings.push(
booking
);

localStorage.setItem(
"bookings",
JSON.stringify(bookings)
);

alert(
"Payment Successful"
);

window.print();

navigate("/");

}

catch (err) {

console.log(err);

alert(
"Booking save failed"
);

}

setLoading(false);

},

modal:{

ondismiss(){

setLoading(
false
);

}

},

theme:{

color:
"#6366f1"

}

};

new window
.Razorpay(
options
)
.open();

}
catch(error){

console.log(
error
);

alert(
"Payment failed"
);

setLoading(
false
);

}

};

return(

<div className="confirmation-container">

<div className="confirmation-card">

<h2 className="success-text">

🎉 Booking Confirmed!

</h2>

<div className="coupon-section">

<h3>

🎁 Apply Offer Coupon

</h3>

<div className="coupon-box">

<input

className="coupon-input"

value={coupon}

onChange={(e)=>

setCoupon(
e.target.value
)

}

placeholder=
"Enter Coupon"

/>

<button

className="apply-btn"

onClick={
applyCoupon
}

>

Apply

</button>

</div>

{

appliedCoupon&&(

<p className="coupon-success">

Coupon Applied:

{" "}

{appliedCoupon}

</p>

)

}

</div>

<div className="ticket-details">

<p>

<strong>

Booking ID:

</strong>

<span>

{bookingId}

</span>

</p>

<p>

<strong>

Movie:

</strong>

<span>

{movieName}

</span>

</p>

<p>

<strong>

Theater:

</strong>

<span>

{theater}

</span>

</p>

<p>

<strong>

City:

</strong>

<span>

{city}

</span>

</p>

<p>

<strong>

Date:

</strong>

<span>

{date}

</span>

</p>

<p>

<strong>

Time:

</strong>

<span>

{time}

</span>

</p>

<p>

<strong>

Seats:

</strong>

<span>

{selectedSeats.join(", ")}

</span>

</p>

<p>

<strong>

Total:

</strong>

<span>

₹{total}

</span>

</p>

<p>

<strong>

Discount:

</strong>

<span>

-₹{discount}

</span>

</p>

<p className="total-amount">

<strong>

₹{finalTotal}

</strong>

</p>

</div>

<div className="confirmation-buttons">

<button

className="home-btn"

onClick={()=>

navigate("/")

}

>

Back To Home

</button>

<button

className="download-btn"

onClick={payNow}

disabled={loading}

>

{

loading
?
"Opening Payment..."
:
"💳 Pay Now"

}

</button>

</div>

</div>

</div>

);

};

export default Confirmation;