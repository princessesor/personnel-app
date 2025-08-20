let personnel = [];
let editIndex = null;

const form = document.getElementById("personnelForm");
const tableBody = document.getElementById("personnelTable");
const updateBtn = document.getElementById("updateBtn");
const searchInput = document.getElementById("search");

// Add Personnel
form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const person = {
    id: document.getElementById("id").value,
    name: document.getElementById("name").value,
    surname: document.getElementById("surname").value,
    trid: document.getElementById("trid").value,
    phone: document.getElementById("phone").value
  };

  // Validation example: TR ID must be 11 digits
  if (!/^\d{11}$/.test(person.trid)) {
    alert("Invalid TR ID (must be 11 digits)");
    return;
  }

  // Add or Update
  if (editIndex === null) {
    personnel.push(person);
  } else {
    personnel[editIndex] = person;
    editIndex = null;
    updateBtn.disabled = true;
  }

  form.reset();
  renderTable();
});

// Render Table
function renderTable() {
  tableBody.innerHTML = "";
  personnel.forEach((p, index) => {
    let row = `
      <tr>
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${p.surname}</td>
        <td>${p.trid}</td>
        <td>${p.phone}</td>
        <td>
          <button onclick="editPerson(${index})">Edit</button>
          <button onclick="deletePerson(${index})">Delete</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// Edit
function editPerson(index) {
  const p = personnel[index];
  document.getElementById("id").value = p.id;
  document.getElementById("name").value = p.name;
  document.getElementById("surname").value = p.surname;
  document.getElementById("trid").value = p.trid;
  document.getElementById("phone").value = p.phone;
  editIndex = index;
  updateBtn.disabled = false;
}

// Delete
function deletePerson(index) {
  personnel.splice(index, 1);
  renderTable();
}

// Search
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = personnel.filter(p => 
    p.name.toLowerCase().includes(keyword) || 
    p.id.includes(keyword)
  );
  tableBody.innerHTML = "";
  filtered.forEach((p, index) => {
    let row = `
      <tr>
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${p.surname}</td>
        <td>${p.trid}</td>
        <td>${p.phone}</td>
        <td>
          <button onclick="editPerson(${index})">Edit</button>
          <button onclick="deletePerson(${index})">Delete</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
});
