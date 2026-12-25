import { readNames } from "./names.js";

const names = readNames();
const list = document.querySelector("#list");

function render() {
  list.textContent = "";
  for (const name of names) {
    const item = document.createElement("li");
    item.textContent = name;
    list.append(item);
  }
}

document.querySelector("#form").addEventListener("submit", () => {
  names.push(document.querySelector("#name").value);
  localStorage.setItem("names", names);
  render();
});

render();
