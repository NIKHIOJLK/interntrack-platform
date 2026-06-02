const API =
"http://localhost:5000/api";


// REGISTER

async function registerUser(){

const name =
document.getElementById("name").value;

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

const response =
await fetch(
`${API}/auth/register`,
{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:JSON.stringify({

name,
email,
password,
role:"student"

})

}
);

const data =
await response.json();

alert(data.message);

window.location =
"login.html";

}



// LOGIN

async function loginUser(){

try{

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

const response =
await fetch(
`${API}/auth/login`,
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,
password
})

}
);

const data =
await response.json();

console.log(data);

localStorage.setItem(
"token",
data.token
);

if(data.user){

localStorage.setItem(
"userName",
data.user.name
);

}else{

localStorage.setItem(
"userName",
"Student"
);

}

window.location =
"dashboard.html";

}
catch(error){

console.error(error);

alert("Login Failed");

}

}
// ADD INTERNSHIP

async function addInternship(){

const token =
localStorage.getItem("token");

const response =
await fetch(
`${API}/internship-records/add`,
{
method:"POST",

headers:{
"Content-Type":"application/json",
"Authorization":token
},

body:JSON.stringify({

companyName:
document.getElementById(
"companyName"
).value,

role:
document.getElementById(
"role"
).value,

duration:
document.getElementById(
"duration"
).value,

skillsLearned:
document.getElementById(
"skillsLearned"
).value,

certificateLink:
document.getElementById(
"certificateLink"
).value

})

}
);

const data =
await response.json();

alert("Internship Added");

window.location =
"./dashboard.html";

}



// ADD HACKATHON

async function addHackathon(){

const token =
localStorage.getItem("token");

const response =
await fetch(
`${API}/hackathons/add`,
{
method:"POST",

headers:{
"Content-Type":"application/json",
"Authorization":token
},

body:JSON.stringify({

hackathonName:
document.getElementById(
"hackathonName"
).value,

organizer:
document.getElementById(
"organizer"
).value,

position:
document.getElementById(
"position"
).value,

certificateLink:
document.getElementById(
"certificateLink"
).value

})

}
);

const data =
await response.json();

alert("Hackathon Added");

window.location =
"./dashboard.html";

}
async function loadInternships(){

const token =
localStorage.getItem("token");

const response =
await fetch(
`${API}/internship-records/my`,
{
headers:{
Authorization:token
}
}
);

const data =
await response.json();

let html = "";

data.forEach(item=>{

html += `
<div class="record-card">

<h3>
${item.companyName}
</h3>

<p>
<b>Role:</b>
${item.role}
</p>

<p>
<b>Duration:</b>
${item.duration}
</p>

<p>
<b>Skills:</b>
${item.skillsLearned}
</p>

<a href="${item.certificateLink}"
target="_blank">

View Certificate

</a>

</div>
`;
});

document.getElementById(
"internships"
).innerHTML = html;

}
async function loadHackathons(){

const token =
localStorage.getItem("token");

const response =
await fetch(
`${API}/hackathons/my`,
{
headers:{
Authorization:token
}
}
);

const data =
await response.json();

let html = "";

data.forEach(item=>{

html += `
<div class="record-card">

<h3>
${item.hackathonName}
</h3>

<p>
<b>Organizer:</b>
${item.organizer}
</p>

<p>
<b>Position:</b>
${item.position}
</p>

<a href="${item.certificateLink}"
target="_blank">

View Certificate

</a>

</div>
`;
});

document.getElementById(
"hackathons"
).innerHTML = html;

}
function logout(){

localStorage.removeItem("token");

window.location =
"login.html";

}
async function loadDashboardStats(){

const token =
localStorage.getItem("token");

const internships =
await fetch(
`${API}/internship-records/my`,
{
headers:{
Authorization:token
}
}
);

const internshipData =
await internships.json();

const hackathons =
await fetch(
`${API}/hackathons/my`,
{
headers:{
Authorization:token
}
}
);

const hackathonData =
await hackathons.json();

document.getElementById(
"internshipCount"
).innerText =
internshipData.length;

document.getElementById(
"hackathonCount"
).innerText =
hackathonData.length;

}