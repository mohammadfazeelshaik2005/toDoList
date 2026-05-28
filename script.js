const input = document.querySelector("input");
const btn = document.querySelector("button");
const ul = document.querySelector("ul");
const arr = [];
btn.addEventListener("click", () => {
  const tex = input.value.trim();
  if (tex == "") {
    return;
  }
  if (arr.includes(tex)) {
    alert("Task already exists");
    input.value = "";
    return;
  }
  arr.push(tex);
  const li = document.createElement("li");
  li.addEventListener("click", () => {
    li.classList.toggle("red");
    setTimeout(() => {
      li.remove();
    }, 5000);
  });
  li.innerText = tex;
  ul.appendChild(li);
  input.value = "";
});
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const tex = input.value.trim();
    if (tex == "") {
      return;
    }
    if (arr.includes(tex)) {
      alert("Task already exists");
      input.value = "";
      return;
    }
    arr.push(tex);
    const li = document.createElement("li");
    li.addEventListener("click", () => {
      li.classList.toggle("red");
      setTimeout(() => {
        li.remove();
      }, 5000);
    });
    li.innerText = tex;
    ul.appendChild(li);
    input.value = "";
  }
});
