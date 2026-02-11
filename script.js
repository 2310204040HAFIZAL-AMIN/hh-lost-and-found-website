/************************************************
 HH LOST & FOUND SYSTEM
 Uses localStorage (No Backend Required)
************************************************/

// Get saved items or empty array
let items = JSON.parse(localStorage.getItem("lostItems")) || [];

/* ===============================
   REPORT LOST ITEM
================================ */
const reportForm = document.getElementById("reportForm");

if (reportForm) {
  reportForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const imageFile = document.getElementById("itemImage").files[0];
    const reader = new FileReader();

    reader.onload = function () {
      const item = {
        name: itemName.value,
        desc: itemDesc.value,
        location: itemLocation.value,
        contact: itemContact.value,
        image: reader.result,
        status: "Lost"
      };

      items.push(item);
      localStorage.setItem("lostItems", JSON.stringify(items));

      alert("Item reported successfully!");
      reportForm.reset();
    };

    reader.readAsDataURL(imageFile);
  });
}

/* ===============================
   DISPLAY ITEMS
================================ */
const foundList = document.getElementById("foundList");
const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");

if (foundList) {
  displayItems();

  searchInput.addEventListener("input", displayItems);
  filterStatus.addEventListener("change", displayItems);
}

function displayItems() {
  foundList.innerHTML = "";

  const search = searchInput.value.toLowerCase();
  const filter = filterStatus.value;

  items.forEach((item, index) => {
    if (
      item.name.toLowerCase().includes(search) &&
      (filter === "all" || item.status === filter)
    ) {
      const li = document.createElement("li");

      li.innerHTML = `
        <span class="status ${item.status === "Found" ? "found" : "lost"}">
          ${item.status}
        </span>

        <img src="${item.image}">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <p><b>Location:</b> ${item.location}</p>
        <p><b>Contact:</b> ${item.contact}</p>

        <div class="item-actions">
          <button class="small-btn mark" onclick="markFound(${index})">Mark Found</button>
          <button class="small-btn delete" onclick="deleteItem(${index})">Delete</button>
        </div>
      `;

      foundList.appendChild(li);
    }
  });
}

/* ===============================
   MARK ITEM AS FOUND
================================ */
function markFound(index) {
  items[index].status = "Found";
  localStorage.setItem("lostItems", JSON.stringify(items));
  displayItems();
}

/* ===============================
   DELETE ITEM
================================ */
function deleteItem(index) {
  if (confirm("Delete this item?")) {
    items.splice(index, 1);
    localStorage.setItem("lostItems", JSON.stringify(items));
    displayItems();
  }
}
