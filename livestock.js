// OPEN & CLOSE MODAL
function openAddModal() {
  document.getElementById("addAnimalModal").style.display = "flex";
}

function closeAddModal() {
  document.getElementById("addAnimalModal").style.display = "none";
}

// ADD ANIMAL LOGIC
document.getElementById("add-animal-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const form = new FormData(e.target);
  const animal = Object.fromEntries(form.entries());

  // Add to table
  const row = `
    <tr>
      <td><strong>${animal.name}</strong></td>
      <td>${animal.tag}</td>
      <td>${animal.type}</td>
      <td>${animal.age} yrs</td>
      <td><span class="status good">${animal.health}</span></td>
      <td>
        <button class="view-btn">View</button>
        <button class="delete-btn">Delete</button>
      </td>
    </tr>
  `;

  document.getElementById("animal-table-body").innerHTML += row;

  closeAddModal();
  e.target.reset();
});
