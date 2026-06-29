const select = document.getElementById("item-list");

const itemId = document.getElementById("item-id");
const itemName = document.getElementById("item-name");
const itemCategory = document.getElementById("item-category");
const itemInventory = document.getElementById("item-inventory");
const itemPrice = document.getElementById("item-price");


// Create dropdown options
items.forEach(function(item) {

  const option = document.createElement("option");

  option.value = item.id;

  option.textContent = item.name;

  select.appendChild(option);

});


// Clear display
function clearDisplay() {

  itemId.textContent = "";
  itemName.textContent = "";
  itemCategory.textContent = "";
  itemInventory.textContent = "";
  itemPrice.textContent = "";

}


// Show selected item
function displayItem(id) {

  if (id === "") {

    clearDisplay();

    return;
  }

  const selected = items.find(function(item) {

    return item.id == id;

  });

  itemId.textContent = selected.id;

  itemName.textContent = selected.name;

  itemCategory.textContent = selected.category;

  itemInventory.textContent = selected.inventory;

  itemPrice.textContent = selected.price;

}


// Initial state
clearDisplay();


// Event
select.addEventListener("change", function() {

  displayItem(select.value);

});