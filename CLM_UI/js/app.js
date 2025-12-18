const BASE_URL = "http://localhost:8080";
const WORKFLOW_API = BASE_URL + "/workflow";

/* =====================
   LOGIN
===================== */
function login() {

  fetch(BASE_URL + "/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username: document.getElementById("username").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => {
    if (!res.ok) {
      throw new Error("Invalid username or password");
    }
    return res.json();
  })
  .then(data => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.username);
    localStorage.setItem("role", data.role);

    window.location.href = "dashboard.html";
  })
  .catch(err => {
    alert(err.message);
  });
}

/* =====================
   WORKFLOW ACTIONS
===================== */
function startWorkflow() {
  callApi("/start");
}

function approveContract() {
  callApi("/decision?approved=true");
}

function rejectContract() {
  callApi("/decision?approved=false");
}

/* =====================
   COMMON API CALL
===================== */
function callApi(path) {

  const token = localStorage.getItem("token");

  if (!token) {
    logout();
    return;
  }

  fetch(WORKFLOW_API + path, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + token
    }
  })
  .then(res => {
    if (res.status === 401 || res.status === 403) {
      logout();
      return;
    }
    return res.text();
  })
  .then(() => {
    document.getElementById("status").innerText =
      "Action completed successfully";
  })
  .catch(() => {
    document.getElementById("status").innerText =
      "Something went wrong";
  });
}

/* =====================
   LOGOUT
===================== */
function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

/* =====================
   CONTRACTS
===================== */

const CONTRACT_API = BASE_URL + "/contracts";

/* Load contracts on page load */
if (window.location.pathname.includes("contracts.html")) {
  loadContracts();
}

function loadContracts() {

  const token = localStorage.getItem("token");

  fetch(BASE_URL + "/contracts", {
    headers: {
      "Authorization": "Bearer " + token
    }
  })
  .then(res => res.json())
  .then(data => {

    const table = document.getElementById("contractsTable");
    table.innerHTML = "";

    data.forEach(contract => {
      table.innerHTML += `
        <tr>
          <td>${contract.contractNumber || ""}</td>
          <td>${contract.title || ""}</td>
          <td>${contract.type || ""}</td>
          <td>${contract.status || ""}</td>
          <td>${contract.counterparty || ""}</td>
        </tr>
      `;
    });
  })
  .catch(err => console.error("Error loading contracts", err));
}


function saveContract() {

  const token = localStorage.getItem("token");

  if (!token) {
    logout();
    return;
  }

  fetch(BASE_URL + "/contracts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({
      contractNumber: document.getElementById("contractNumber").value,
      title: document.getElementById("contractTitle").value,
      type: document.getElementById("contractType").value,
      status: document.getElementById("contractStatus").value,
      startDate: document.getElementById("startDate").value,
      endDate: document.getElementById("endDate").value,
      counterparty: document.getElementById("counterparty").value,
      description: document.getElementById("description").value
    })
  })
  .then(res => {
    if (!res.ok) {
      throw new Error("Failed to save contract");
    }
    return res.json();
  })
  .then(() => {
    alert("Contract created successfully");
    location.reload();
  })
  .catch(err => alert(err.message));
}

/* =====================
   DASHBOARD
===================== */

function loadDashboardStats() {

  const token = localStorage.getItem("token");
  if (!token) {
    logout();
    return;
  }

  fetch(BASE_URL + "/contracts/count", {
    headers: {
      "Authorization": "Bearer " + token
    }
  })
  .then(res => res.json())
  .then(count => {
    const el = document.getElementById("contractCount");
    if (el) {
      el.innerText = count;
    }
  })
  .catch(err => console.error("Failed to load dashboard stats", err));
}

/* Auto-load dashboard data */
if (window.location.pathname.includes("dashboard.html")) {
  loadDashboardStats();
}


