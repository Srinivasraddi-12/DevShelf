(() => {
  const THEME_KEY = "devshelf_theme";
  const NOTES_KEY = "devshelf_notes_v1";

  const PROJECTS = [
    { name: "HabitHeat", tag: "web", summary: "84-day CSS Grid habit tracker with localStorage." },
    { name: "SplitEase", tag: "app", summary: "Offline INR expense splitter and settlement copier." },
    { name: "MessLedger", tag: "app", summary: "Daily campus spend and monthly cap tracker." }
  ];

  const themeToggle = document.getElementById("theme-toggle");
  const projectList = document.getElementById("project-list");
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const noteForm = document.getElementById("note-form");
  const noteInput = document.getElementById("note-input");
  const noteList = document.getElementById("note-list");
  const noteCount = document.getElementById("note-count");

  let activeTag = "all";
  let notes = JSON.parse(localStorage.getItem(NOTES_KEY) || "[]");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  applyTheme(localStorage.getItem(THEME_KEY) || "light");
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  function renderProjects() {
    const items = activeTag === "all" ? PROJECTS : PROJECTS.filter((p) => p.tag === activeTag);
    projectList.innerHTML = items.map((p) => `
      <li class="item">
        <div>
          <strong>${p.name}</strong>
          <small>${p.summary}</small>
        </div>
        <span class="badge">${p.tag === "web" ? "Website" : "Web App"}</span>
      </li>
    `).join("");
  }

  function renderNotes() {
    noteCount.textContent = String(notes.length);
    noteList.innerHTML = "";
    notes.forEach((n, idx) => {
      const li = document.createElement("li");
      li.className = "item";
      const span = document.createElement("span");
      span.textContent = n;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "del-btn";
      btn.textContent = "Delete";
      btn.addEventListener("click", () => {
        notes.splice(idx, 1);
        localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
        renderNotes();
      });
      li.append(span, btn);
      noteList.appendChild(li);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTag = btn.dataset.tag;
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderProjects();
    });
  });

  noteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = noteInput.value.trim();
    if (!val) return;
    notes.unshift(val);
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    noteInput.value = "";
    renderNotes();
  });

  renderProjects();
  renderNotes();
})();