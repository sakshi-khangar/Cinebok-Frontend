import axios from "axios";

function Payment(){

const pay = async () => {

try {

if (!window.Razorpay) {

await new Promise((res) => {

const script =
document.createElement("script");

script.src =
"https://checkout.razorpay.com/v1/checkout.js";

script.onload = res;

document.body.appendChild(script);

});

}

const order =
await axios.post(
"http://localhost:8080/payment/create",
{
amount:500
}
);

const data =
order.data;

console.log(data);

const options = {

key: data.key,

amount: data.amount,

currency:
data.currency || "INR",

order_id:
data.id,

name:
"Test Payment",

description:
"Movie Booking",

handler: function(response){

console.log(response);

// current booking lao
const currentBooking =
JSON.parse(
localStorage.getItem(
"currentBooking"
) || "{}"
);

// purani bookings lao
const allBookings =
JSON.parse(
localStorage.getItem(
"bookings"
) || "[]"
);

// payment details add
currentBooking.paymentId =
response.razorpay_payment_id;

currentBooking.paymentStatus =
"SUCCESS";

// save booking
allBookings.push(
currentBooking
);

localStorage.setItem(
"bookings",
JSON.stringify(allBookings)
);

alert(
"Payment Success"
);

},

prefill:{
name:"",
email:"",
contact:""
},

theme:{
color:"#3399cc"
},
modal:{
ondismiss(){
console.log(
"Payment Closed"
);
}
}

};

const rzp =
new window.Razorpay(
options
);

rzp.on(
"payment.failed",
function(response){

console.log(
response
);

alert(
response.error.description
);

}
);

rzp.open();

}
catch(err){

console.log(err);

alert(
"Payment Error"
);

}

};



return(

<button
onClick={pay}
>

Pay ₹500

</button>

);

}

export default Payment;