import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  useNavigate,
} from "react-router-dom";

import "./Events.css";

function Events() {

const navigate =
useNavigate();

const [events,setEvents]=
useState([]);


// FETCH EVENTS

const fetchEvents=
async()=>{

try{

const res=
await axios.get(
"http://localhost:8080/api/events"
);

setEvents(
res.data
);

}

catch(err){

console.log(err);

}

};


useEffect(()=>{

fetchEvents();

},[]);


return (

<div className="events-page">

<div className="events-header">

<h1>
🎉 Upcoming Events
</h1>

<p>
Book tickets for concerts,
comedy, sports & more
</p>

</div>


<div className="events-grid">

{

events.length===0

?

<p className="empty-events">
No Events Available
</p>

:

events.map((event)=>(

<div
className="event-card"
key={event.id}
>

<div
className="event-image-wrapper"
>

<img
src={event.image}
alt={event.title}
className="event-image"
/>

<span
className="live-badge"
>
LIVE
</span>

</div>


<div
className="event-content"
>

<span
className="event-category"
>

{event.category}

</span>


<h2
className="event-title"
>

{event.title}

</h2>


<div
className="event-info"
>

<p>
📅 {event.date}
</p>

<p>
📍 {event.location}
</p>

</div>


<div
className="event-footer"
>

<span
className="event-price"
>

{event.price}

</span>

<button

className="book-btn"

onClick={()=>

navigate(
"/event-booking",
{
state:event
}
)

}

>

Book Now

</button>

</div>

</div>

</div>

))

}

</div>

</div>

);

}

export default Events;