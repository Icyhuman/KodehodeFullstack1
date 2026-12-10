const hoverers = document.querySelectorAll(".hoverColor");
console.log("whaddup")
console.log(hoverers)
for (item of hoverers) {
    console.log(item)
  const hovC = document.createElement("div");
  hovC.classList.add("hoverChild");
  item.appendChild(hovC);
}
