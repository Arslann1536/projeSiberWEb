const button = document.getElementById("btn");
const list = document.getElementById("list");

button.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "Yeni Kullanıcı";
  list.appendChild(li);
  
});
