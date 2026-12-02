// =====================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// =====================================================
// Tip: change the text between the quotes. Don't delete
// the quotes, commas, brackets [ ] or semicolons ;

var MY_NAME = "Jayanth C";
var MY_BRANCH = "1st Year Engineering Student";
var MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

// Colors (try "#f59e0b", "#ef4444", "#3b82f6" for THEME_COLOR)
var THEME_COLOR = "#14b8a6";
var BACKGROUND_COLOR = "#090d16";
var CARD_COLOR = "#111827";

// Footer links (put your own profile links here)
var GITHUB_URL = "https://github.com/your-username";
var LINKEDIN_URL = "https://www.linkedin.com/in/your-username";

// Lists: keep each item inside quotes and separated by commas
var SKILLS = ["HTML5", "CSS3", "JavaScript", "Git & GitHub", "VS Code", "REST APIs"];

var HOBBIES = ["🏏 Cricket", "♟️ Chess", "🎨 Poster Design", "🤖 Robotics & Tinkering", "🎵 Music", "Guitar"];

// Projects: write each one as "Title | Description"
var PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// =====================================================
// === END OF EDIT SECTION: no need to change below ===
// =====================================================


// ---------- Apply colors to the whole page ----------
var root = document.documentElement;
root.style.setProperty("--accent", THEME_COLOR);
root.style.setProperty("--bg", BACKGROUND_COLOR);
root.style.setProperty("--card", CARD_COLOR);

// ---------- Fill in text ----------
document.title = MY_NAME + " | Portfolio";
document.getElementById("logo").textContent = MY_NAME;
document.getElementById("name").textContent = MY_NAME;
document.getElementById("branch").textContent = MY_BRANCH;
document.getElementById("bio").textContent = MY_BIO;
document.getElementById("footerName").textContent = MY_NAME;
document.getElementById("githubLink").href = GITHUB_URL;
document.getElementById("linkedinLink").href = LINKEDIN_URL;

// ---------- Skills ----------
var skillsList = document.getElementById("skillsList");
SKILLS.forEach(function (skill) {
  var pill = document.createElement("span");
  pill.className = "pill";
  pill.textContent = skill;
  skillsList.appendChild(pill);
});

// ---------- Projects ----------
var projectsGrid = document.getElementById("projectsGrid");
PROJECTS.forEach(function (item) {
  var parts = item.split("|");
  var title = parts[0].trim();
  var description = parts.length > 1 ? parts[1].trim() : "";

  var card = document.createElement("div");
  card.className = "card";

  var h3 = document.createElement("h3");
  h3.textContent = title;

  var p = document.createElement("p");
  p.textContent = description;

  card.appendChild(h3);
  card.appendChild(p);
  projectsGrid.appendChild(card);
});

// ---------- Hobbies ----------
var hobbiesGrid = document.getElementById("hobbiesGrid");

function addHobbyCard(text) {
  var card = document.createElement("div");
  card.className = "hobby-card";
  card.textContent = text;
  hobbiesGrid.appendChild(card);
}

HOBBIES.forEach(addHobbyCard);

var hobbyInput = document.getElementById("hobbyInput");

function addNewHobby() {
  var text = hobbyInput.value.trim();
  if (text === "") {
    hobbyInput.focus();
    return;
  }
  addHobbyCard(text);
  hobbyInput.value = "";
  hobbyInput.focus();
}

document.getElementById("addHobbyBtn").addEventListener("click", addNewHobby);
hobbyInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addNewHobby();
  }
});

// ---------- Mobile menu ----------
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// Close the menu after tapping a link
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
});