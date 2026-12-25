function readNames() {
  return JSON.parse(localStorage.getItem("names")) || [];
}
