let shoppingList = ["milk", "egg", "bread"];

//Render the shopping list
function renderList() {
  const listElement = document.getElementById("shopping-list");
  const messageElement = document.getElementById("message");

  listElement.innerHTML = "";

  shoppingList.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item}`;
    listElement.appendChild(li);
  });
}

// Add a new item
function addItem() {
  const input = document.querySelector(".addItem input");
  const newItem = input.value.trim();

  if (shoppingList.length >= 5) {
    alert("Your shopping list is full.");
    input.value = "";
    return;
  }
  if (newItem) {
    shoppingList.push(newItem);
    input.value = "";
    renderList();
  } else {
    alert("Please input an item.");
  }
}

// Delete the last item
function deleteLastItem() {
  if (shoppingList.length > 0) {
    shoppingList.pop();
    renderList();
  } else {
    alert("Your Shopping List is empty.");
  }
}

// Check if an item exists in the list
function checkItem() {
  const input = document.querySelector(".checkItem input");
  const itemName = input.value.trim();

  if (!itemName) {
    alert("Please input the check item");
    return;
  }

  if (shoppingList.includes(itemName)) {
    alert(`${itemName} is in your shopping list.✅`);
  } else {
    alert(`${itemName} is not in your shopping list.❌`);
  }
}

//Example Item in assignment requirement
let item = {
  name: "milk",
  price: 12,
  quantity: 1,
};
function renderItem(item) {
  const display = document.getElementById("item-display");
  display.innerHTML = `
  Name: ${item.name} <br>
  Price: ${item.price} <br>
  Quantity: ${item.quantity}
  `;
}

// Bind event listeners to buttons
document
  .querySelector(".checkItem button")
  .addEventListener("click", checkItem);
document
  .querySelector(".deleteItem button")
  .addEventListener("click", deleteLastItem);
document.querySelector(".addItem button").addEventListener("click", addItem);

// Initial render when the page loads
renderList();
renderItem(item);
