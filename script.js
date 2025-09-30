const itemForm = document.querySelector("#item-form");
const itemInput = document.querySelector("#item-input");
const itemList = document.querySelector("#item-list");
const clearButton = document.querySelector("#clear");
const filterItem = document.querySelector("#filter");

function addItem(e) {
  e.preventDefault();
  const newItem = itemInput.value;
  // input validation
  if (newItem === "") {
    alert("Please add an item");
    return;
  }

  // create list item
  const li = document.createElement("li");
  li.appendChild(document.createTextNode(newItem));

  const button = createButton("remove-item btn-link text-red");
  li.appendChild(button);

  // add li to DOM
  itemList.appendChild(li);
  checkUI();
  itemInput.value = "";
}

function createButton(classes) {
  const button = document.createElement("button");
  button.className = classes;

  const icon = createIcon("fa-solid fa-xmark");
  button.appendChild(icon);
  return button;
}

function createIcon(classes) {
  const icon = document.createElement("i");
  icon.className = classes;
  return icon;
}

function removeItem(e) {
  if (e.target.parentElement.classList.contains("remove-item")) {
    if (confirm("Are you sure?")) {
      e.target.parentElement.parentElement.remove();
      checkUI();
    }
  }
}

function clearItems() {
  while (itemList.firstChild) {
    itemList.removeChild(itemList.firstChild);
  }
  checkUI();
}

function filterItems(e) {
  const filter = e.target.value.toLowerCase();
  const items = itemList.querySelectorAll("li");
  items.forEach((item)=> {
  const text = item.textContent.toLowerCase();
  item.style.display = text.includes(filter) ? "block": "none"
  }
  )
}

function checkUI() {
  const items = itemList.querySelectorAll("li");
  if (items.length === 0) {
    clearButton.style.display = "none";
    filterItem.style.display = "none";
  } else {
    clearButton.style.display = "block";
    filterItem.style.display = "block";
  }
}

// Event Listeners
itemForm.addEventListener("submit", addItem);
itemList.addEventListener("click", removeItem);
clearButton.addEventListener("click", clearItems);
filterItem.addEventListener("input", filterItems);

checkUI();
