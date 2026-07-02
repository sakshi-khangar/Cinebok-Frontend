import React, { useEffect, useState } from "react";
import "./MyProfile.css";
import axios from "axios";

export default function Profile() {

const [user, setUser] = useState({});
const [showChangePass, setShowChangePass] = useState(false);

const [oldPass, setOldPass] = useState("");
const [newPass, setNewPass] = useState("");

const [message, setMessage] = useState("");

const [profilePic, setProfilePic] = useState("");

const [showForgot, setShowForgot] = useState(false);

const [forgotEmail, setForgotEmail] = useState("");

const [otp, setOtp] = useState("");

const [step, setStep] = useState(1);

useEffect(() => {

const storedUser =
JSON.parse(
localStorage.getItem("user") || "{}"
);

console.log(storedUser);

setUser(storedUser);

setProfilePic(
storedUser.profilePic || ""
);

}, []);
useEffect(()=>{

if(message){

const timer=setTimeout(()=>{

setMessage("");

},3000);

return ()=>clearTimeout(timer);

}

},[message]);

const handleImageUpload = (e) => {

const file = e.target.files[0];

if(file){

const reader =
new FileReader();

reader.onloadend=()=>{

setProfilePic(
reader.result
);

};

reader.readAsDataURL(file);

}

};

const handleSaveProfile = async () => {

try{

const updatedUser={

...user,

profilePic

};

setUser(updatedUser);

localStorage.setItem(
"user",
JSON.stringify(updatedUser)
);

window.dispatchEvent(
new Event("storage")
);

setMessage(
"Profile updated successfully ✅"
);

}

catch{

setMessage(
"Profile update failed"
);

}

};

const handleChangePassword = async () => {

try{

await axios.post(

"http://localhost:8080/api/auth/change-password",

{

email:user.email,

oldPassword:oldPass,

newPassword:newPass

}

);

setMessage(
"Password changed successfully ✅"
);

setOldPass("");

setNewPass("");

setShowChangePass(false);

}

catch(err){

setMessage(

err.response?.data ||

"Password change failed"

);

}

};

const sendOtp = async () => {

if(!forgotEmail){

setMessage("Enter email");

return;

}

try{

const res =
await axios.post(
"http://localhost:8080/api/auth/send-otp",
{
email:forgotEmail
}
);

console.log(res.data);

setMessage("OTP sent successfully ✅ Check backend console");

setStep(2);

}
catch(err){

console.log(
err.response?.data
);

setMessage(
err.response?.data
||
"OTP failed"
);

}

};

const resetPassword = async()=>{
    if(!otp){
setMessage("Enter OTP");
return;
}

try{

await axios.post(

"http://localhost:8080/api/auth/forgot-password",

{

email:forgotEmail,

otp:otp,

newPassword:newPass

}

);

setMessage(
"Password reset successful ✅"
);

setShowForgot(false);

setForgotEmail("");

setOtp("");

setNewPass("");

setStep(1);

}

catch(err){

setMessage(

err.response?.data ||

"Password reset failed"

);

}

};
return (

<div className="profile-page">

<h2>My Profile</h2>

<div className="profile-card">

{message && (
<div className="msg">
{message}
</div>
)}

{/* IMAGE */}

<div className="avatar-section">

<img
src={
profilePic ||
"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
}
className="big-avatar"
alt="profile"
/>

<label className="camera-icon">

📷

<input
type="file"
hidden
onChange={handleImageUpload}
/>

</label>

</div>

{/* DETAILS */}

<div className="details">

<h3>Account Details</h3>

<div className="input-group">

<label>Name</label>

<input
type="text"
value={user.name || ""}

onChange={(e)=>

setUser({
...user,
name:e.target.value
})

}
/>

</div>

<div className="input-group">

<label>Email</label>

<input
type="email"
value={user.email || ""}

onChange={(e)=>

setUser({
...user,
email:e.target.value
})

}
/>

</div>

<div className="input-group">

<label>Phone</label>

<input
type="text"
value={user.phone || ""}

onChange={(e)=>

setUser({
...user,
phone:e.target.value
})

}
/>

</div>

<button
className="save-btn"
onClick={handleSaveProfile}
>

Save Profile

</button>

</div>

{/* SECURITY */}

<div className="password-box">

<h3>Security</h3>

<button
className="change-btn"
onClick={()=>
setShowChangePass(
!showChangePass
)
}
>

Change Password

</button>

<button
className="forgot-btn"
onClick={()=>{
setShowForgot(true);
setStep(1);
}}
>

Forgot Password?

</button>

{showChangePass && (

<div className="pass-form">

<input
type="password"
placeholder="Old Password"
value={oldPass}

onChange={(e)=>
setOldPass(
e.target.value
)
}
/>

<input
type="password"
placeholder="New Password"
value={newPass}

onChange={(e)=>
setNewPass(
e.target.value
)
}
/>

<button
className="save-btn"
onClick={
handleChangePassword
}
>

Update Password

</button>

</div>

)}

</div>

</div>

{/* FORGOT PASSWORD */}

{showForgot && (

<div className="popup-overlay">

<div className="popup-box">

{step===1 && (

<>

<h3>Enter Email</h3>

<input
type="email"
placeholder="Enter Email"
value={forgotEmail}

onChange={(e)=>
setForgotEmail(
e.target.value
)
}
/>

<button
onClick={
sendOtp
}
>

Send OTP

</button>

</>

)}

{step===2 && (

<>

<h3>Verify OTP</h3>

<input
type="text"
placeholder="Enter OTP"
value={otp}

onChange={(e)=>
setOtp(
e.target.value
)
}
/>

<input
type="password"
placeholder="New Password"
value={newPass}

onChange={(e)=>
setNewPass(
e.target.value
)
}
/>

<button
onClick={
resetPassword
}
>

Save Password

</button>

</>

)}

<button
onClick={()=>{

setShowForgot(false);

setStep(1);

}}
>

Close

</button>

</div>

</div>

)}

</div>

);

}