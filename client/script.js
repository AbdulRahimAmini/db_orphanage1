
const API = "/api";

async function login() {
  const res = await fetch(API + "/auth/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: document.getElementById("user").value,
      password: document.getElementById("pass").value
    })
  });
  const data = await res.json();
  if (data.success) {
    loadOrphans();
  } else {
    alert("Login failed");
  }
}

async function loadOrphans() {
  const res = await fetch(API + "/orphans");
  const data = await res.json();
  const table = document.getElementById("table");
  table.innerHTML = "";
  data.forEach(o => {
    table.innerHTML += `
      <tr>
        <td>${o.name}</td>
        <td>${o.age}</td>
        <td>${o.gender}</td>
        <td><button onclick="deleteItem('${o._id}')">Delete</button></td>
      </tr>`;
  });
}

async function addOrphan() {
  await fetch(API + "/orphans", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: document.getElementById("name").value,
      age: document.getElementById("age").value,
      gender: document.getElementById("gender").value
    })
  });
  loadOrphans();
}

async function deleteItem(id) {
  await fetch(API + "/orphans/" + id, { method: "DELETE" });
  loadOrphans();
}
