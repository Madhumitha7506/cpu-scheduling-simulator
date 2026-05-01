function getBurstArray(){
let input = document.getElementById("burstTimes").value;
return input.split(",").map(Number);
}

// ================= FCFS =================
function runFCFS(){
let bursts = getBurstArray();
let n = bursts.length;

let wt = [0];
let tat = [];
let gantt = [];

for(let i=1;i<n;i++){
wt[i] = wt[i-1] + bursts[i-1];
}

for(let i=0;i<n;i++){
tat[i] = wt[i] + bursts[i];
gantt.push("P"+(i+1));
}

displayTable(bursts, wt, tat);
drawGantt(gantt);
}

// ================= SJF =================
function runSJF(){
let bursts = getBurstArray();

let processes = bursts.map((b,i)=>({id:i+1, burst:b}));
processes.sort((a,b)=>a.burst-b.burst);

let wt = [];
let tat = [];
let gantt = [];

wt[0]=0;

for(let i=1;i<processes.length;i++){
wt[i]=wt[i-1]+processes[i-1].burst;
}

for(let i=0;i<processes.length;i++){
tat[i]=wt[i]+processes[i].burst;
gantt.push("P"+processes[i].id);
}

displayTable(
processes.map(p=>p.burst),
wt,
tat,
processes.map(p=>p.id)
);

drawGantt(gantt);
}

// ================= ROUND ROBIN =================
function runRR(){
let bursts = getBurstArray();
let quantum = parseInt(document.getElementById("quantum").value);

let rem = [...bursts];
let time = 0;
let gantt = [];

while(true){
let done = true;

for(let i=0;i<rem.length;i++){
if(rem[i]>0){
done=false;

if(rem[i]>quantum){
time += quantum;
rem[i] -= quantum;
gantt.push("P"+(i+1));
}
else{
time += rem[i];
gantt.push("P"+(i+1));
rem[i]=0;
}
}
}

if(done) break;
}

drawGantt(gantt);
alert("Round Robin completed (check Gantt chart)");
}

// ================= DISPLAY =================
function displayTable(burst, wt, tat, ids=null){

let table = document.getElementById("resultTable");

table.innerHTML = `
<tr>
<th>Process</th>
<th>Burst</th>
<th>Waiting</th>
<th>Turnaround</th>
</tr>
`;

for(let i=0;i<burst.length;i++){
let pid = ids ? ids[i] : i+1;

table.innerHTML += `
<tr>
<td>P${pid}</td>
<td>${burst[i]}</td>
<td>${wt[i]}</td>
<td>${tat[i]}</td>
</tr>
`;
}
}

// ================= GANTT =================
function drawGantt(gantt){
let chart = document.getElementById("ganttChart");
chart.innerHTML = "";

gantt.forEach(p=>{
let block = document.createElement("div");
block.classList.add("block");
block.innerText = p;
chart.appendChild(block);
});
}