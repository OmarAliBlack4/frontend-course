const output = document.querySelector("output");
const search = document.querySelector("#search");
const button = document.querySelector("#button");
const list = document.querySelector("#list");

search.addEventListener("onInput", () => {
  output.textContent = search.value;
});

function addItem() {
  const item = document.createElement("li");
  item.textContent = "Item";
  list.append("item");
}

button.addEventListener("click", addItem());
