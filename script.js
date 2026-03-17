const activities = [
{
name:"HTML Practice",
description:"Complete HTML basic exercises",
status:"Pending"
},
{
name:"CSS Styling",
description:"Design webpage layout using CSS",
status:"Pending"
},
{
name:"JavaScript Basics",
description:"Learn variables and functions",
status:"Pending"
},
{
name:"Mini Project",
description:"Build simple web page",
status:"Pending"
},
{
name:"Debugging",
description:"Fix code errors",
status:"Pending"
},
{
name:"Code Review",
description:"Review and improve code",
status:"Pending"
}
];

function showSection(sectionId){
document.querySelectorAll(".section").forEach(sec=>{
sec.classList.remove("active");
});
document.getElementById(sectionId).classList.add("active");
}

function loadActivities(){
const container=document.getElementById("activityList");
container.innerHTML="";

activities.forEach((activity,index)=>{

const div=document.createElement("div");
div.className="activity";

div.innerHTML=`
<h3>${activity.name}</h3>
<p>${activity.description}</p>
<p class="status ${activity.status==='Completed'?'completed':'pending'}">
Status: ${activity.status}
</p>
<button class="completeBtn" onclick="completeActivity(${index})">
Mark as Completed
</button>
`;

container.appendChild(div);

});

updateProgress();
}

function completeActivity(index){
activities[index].status="Completed";
loadActivities();
}

function updateProgress(){
const completed=activities.filter(a=>a.status==="Completed").length;
const total=activities.length;

document.getElementById("progressText").innerText=
`Progress: ${completed} out of ${total} activities completed`;
}

loadActivities();