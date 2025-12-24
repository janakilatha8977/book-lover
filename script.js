// THEME TOGGLE
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "☀️ Light Mode";
  } else {
    themeBtn.textContent = "🌙 Dark Mode";
  }
});

// COMMENTS (Local Storage)
const form = document.getElementById("commentForm");
const list = document.getElementById("commentList");

let comments = JSON.parse(localStorage.getItem("comments")) || [];

function renderComments() {
  list.innerHTML = "";
  comments.forEach(comment => {
    const div = document.createElement("div");
    div.className = "comment-box";
    div.innerHTML = `<strong>${comment.name}</strong><p>${comment.message}</p>`;
    list.appendChild(div);
  });
}

renderComments();

form.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;

  comments.push({ name, message });
  localStorage.setItem("comments", JSON.stringify(comments));

  form.reset();
  renderComments();
});
