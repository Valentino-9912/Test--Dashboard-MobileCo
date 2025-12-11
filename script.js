// DATA MOCK 
let events = [
  { id:1, name:"Frontend Meetup", date:"2025-02-10", location:"Jakarta", status:"published" },
  { id:2, name:"Product Launching 2025", date:"2025-03-12", location:"Bandung", status:"published" },
  { id:3, name:"Design Sprint 101", date:"2025-04-01", location:"Online", status:"draft" }
];


let transactions = [
  { id:1, user:"Budi Santoso", event:"Frontend Meetup", date:"2025-02-08", method:"Gopay", status:"success", amount:150000 },
  { id:2, user:"Siti Aisyah", event:"Product Launching", date:"2025-02-10", method:"OVO", status:"success", amount:200000 },
  { id:3, user:"Kevin Lim", event:"Design Sprint 101", date:"2025-02-05", method:"Bank Transfer", status:"refund", amount:250000 }
];


let editing = null;

// LOGIN 
document.getElementById("loginForm").addEventListener("submit", e=>{
  e.preventDefault();
  document.getElementById("login-screen").style.display="none";
  document.getElementById("app").style.display="flex";
});

// SIDEBAR 
const views = document.querySelectorAll(".view");
const navButtons = document.querySelectorAll("[data-view]");

navButtons.forEach(btn=>{
  btn.onclick = () => {
    // ganti view
    views.forEach(v=>v.classList.remove("active"));
    document.getElementById("view-"+btn.dataset.view).classList.add("active");

    // highlight menu aktif
    navButtons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
  };
});

// set default active ke Dashboard
navButtons.forEach(b=>{
  if(b.dataset.view==="dashboard") b.classList.add("active");
});



document.getElementById("logoutBtn").onclick=()=>{
  location.reload();
};

// EVENT CRUD 
function renderEvents(){
  let tbody = document.getElementById("eventTableBody");
  tbody.innerHTML = "";
  events.forEach((e,i)=>{
    tbody.innerHTML += `
      <tr>
        <td>${i+1}</td>
        <td>${e.name}</td>
        <td>${e.date}</td>
        <td>${e.location}</td>
        <td>${e.status}</td>
       <td>
  <button class="btn-action btn-edit" onclick="editEvent(${e.id})">
    ✎ <span>Edit</span>
  </button>
  <button class="btn-action btn-delete" onclick="delEvent(${e.id})">
    🗑 <span>Hapus</span>
  </button>
</td>

      </tr>
    `;
  });
}
renderEvents();

document.getElementById("saveEvent").onclick = ()=> {
  let name = eventName.value.trim();
  if(!name) return alert("Nama wajib");
  
  let newData = {
    id: editing ?? Date.now(),
    name, date: eventDate.value,
    location: eventLocation.value,
    status: eventStatus.value
  };

  if(editing){
    events = events.map(ev => ev.id===editing ? newData : ev);
    editing = null;
  } else {
    events.push(newData);
  }

  renderEvents();
};

function editEvent(id){
  let ev = events.find(x=>x.id===id);
  editing = id;
  eventName.value = ev.name;
  eventDate.value = ev.date;
  eventLocation.value = ev.location;
  eventStatus.value = ev.status;
}

function delEvent(id){
  if(confirm("Hapus event?")){
    events = events.filter(x=>x.id!==id);
    renderEvents();
  }
}

// TRANSAKSI 
function renderTx(filter=""){
  let tbody = document.getElementById("transactionTableBody");
  tbody.innerHTML="";
  transactions
    .filter(t=> (t.user+t.event).toLowerCase().includes(filter.toLowerCase()))
    .forEach((t,i)=>{
      tbody.innerHTML += `
        <tr>
          <td>${i+1}</td>
          <td>${t.user}</td>
          <td>${t.event}</td>
          <td>${t.date}</td>
          <td>${t.method}</td>
          <td>${t.status}</td>
          <td>Rp ${t.amount.toLocaleString()}</td>
        </tr>`;
    });
}
renderTx();
document.getElementById("transactionSearch").oninput = e => {
  renderTx(e.target.value);
};
