import React, {
useEffect,
useState
} from "react";

import axios from "axios";

import {
useNavigate
} from "react-router-dom";

import "./AdminTheater.css";

const AdminTheaters = () => {

const navigate =
useNavigate();

const [movies,
setMovies]
=
useState([]);

const [theaters,
setTheaters]
=
useState([]);

const [name,
setName]
=
useState("");

const [city,
setCity]
=
useState("Nagpur");

const [movieId,
setMovieId]
=
useState("");

const [timings,
setTimings]
=
useState("");

const [editId,
setEditId]
=
useState(null);


useEffect(()=>{

fetchMovies();

fetchTheaters();

},[]);



const fetchMovies =
async()=>{

try{

const res =
await axios.get(
"http://localhost:8080/api/movies"
);

setMovies(
res.data
);

}

catch(err){

console.log(err);

}

};



const fetchTheaters =
async()=>{

try{

const res =
await axios.get(
"http://localhost:8080/api/theaters"
);

setTheaters(
res.data
);

}

catch(err){

console.log(err);

}

};




const handleAddOrUpdate =
async()=>{

if(
!name
||
!movieId
||
!timings
){

alert(
"Fill all fields"
);

return;

}


const data = {

name,

city,

timings:
timings
.split(",")
.map(
(t)=>
t.trim()
),

movie:{

id:
Number(
movieId
)

}

};


try{


if(
editId
){

await axios.put(

`http://localhost:8080/api/theaters/${editId}`,

data

);

alert(
"Theater Updated ✅"
);

}

else{

await axios.post(

"http://localhost:8080/api/theaters",

data

);

alert(
"Theater Added ✅"
);

}


fetchTheaters();

setName("");

setCity(
"Nagpur"
);

setMovieId("");

setTimings("");

setEditId(
null
);


}

catch(err){

console.log(err);

alert(
"Failed"
);

}

};




const handleEdit =
(theater)=>{

setEditId(
theater.id
);

setName(
theater.name
);

setCity(
theater.city
);

setMovieId(
theater.movie?.id
||
""
);

setTimings(

theater.timings?.join(",")

||

""

);

};




const handleDelete =
async(id)=>{

try{

await axios.delete(

`http://localhost:8080/api/theaters/${id}`

);

fetchTheaters();

}

catch(err){

console.log(err);

}

};
return (

<div className="admin-container">

<div className="admin-header">

<h1>
🎭 Manage Theaters
</h1>

<button
className="back-btn"
onClick={() => navigate(-1)}
>
← Back
</button>

</div>


{/* FORM */}

<div className="form-container">

<input
type="text"
placeholder="Theater Name"
value={name}
onChange={(e) =>
setName(e.target.value)
}
/>

<select
value={city}
onChange={(e) =>
setCity(e.target.value)
}
>

<option>Nagpur</option>
<option>Mumbai</option>
<option>Pune</option>

</select>


<select
value={movieId}
onChange={(e) =>
setMovieId(e.target.value)
}
>

<option value="">
Select Movie
</option>

{
movies.map((movie) => (

<option
key={movie.id}
value={movie.id}
>

{movie.title}

</option>

))
}

</select>


<input
type="text"
placeholder="Timings (10:00 AM,1:00 PM)"
value={timings}
onChange={(e) =>
setTimings(
e.target.value
)
}
/>


<button
onClick={
handleAddOrUpdate
}
>

{
editId
?
"Update Theater"
:
"Add Theater"
}

</button>

</div>



{/* THEATER LIST */}

<div className="theater-list">

{

theaters.length === 0

?

(

<p>
No theaters found
</p>

)

:

(

theaters.map((theater) => (

<div
key={theater.id}
className="theater-card"
>

<h3>

{theater.name}

</h3>


<p>

📍
{theater.city}

</p>


<p>

🎬 Movie : {theater.movie?.title||"Not Assigned"}

</p>


<p>

🕒

{

Array.isArray(
theater.timings
)

?

theater.timings.join(", ")

:

"No timings"

}

</p>


<div
className="btn-row"
>

<button
onClick={() =>
handleEdit(
theater
)
}
>

Edit

</button>


<button
onClick={() =>
handleDelete(
theater.id
)
}
>

Delete

</button>

</div>

</div>

))

)

}

</div>

</div>

);

};

export default AdminTheaters;