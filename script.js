let currentSection = 1;
let currentLesson = 0;

// lesson sources
const lessons = {
  1: ["video1.mp4", "video2.mp4", "video1.mp4"],
  2: ["video1.mp4", "video2.mp4", "video1.mp4"],
  3: ["video1.mp4", "video2.mp4", "video1.mp4"],
  4: ["video1.mp4", "video2.mp4", "video1.mp4"],
  5: ["video1.mp4", "video2.mp4", "video1.mp4"]
};

// open / close sidebar sections
function toggleSection(num) {
  document.getElementById(`sec-${num}`).classList.toggle("open");
}

// lesson clicking event
document.querySelectorAll(".lesson-item").forEach(item => {
  item.addEventListener("click", () => {
    currentSection = Number(item.getAttribute("data-section"));

    if (item.classList.contains("assignment")) {
      openAssignment(currentSection);
      return;
    }

    currentLesson = Number(item.getAttribute("data-lesson"));
    loadLesson(currentSection, currentLesson);
  });
});

// load lesson video
function loadLesson(section, index) {
  currentSection = section;
  currentLesson = index;
  
  const video = lessons[section][index];

  document.getElementById("lesson-title").innerText = 
    `Section ${section} — Lesson ${index + 1}`;

  document.getElementById("assignment-box").style.display = "none";
  document.getElementById("comments-box").style.display = "block";

  document.getElementById("video-container").innerHTML = `
    <video controls width="100%">
      <source src="${video}" type="video/mp4">
    </video>
  `;

  markFinished(section, index);
}

// mark lesson completed
function markFinished(sec, les) {
  const selector = `.lesson-item[data-section='${sec}'][data-lesson='${les}']`;
  document.querySelector(selector).classList.add("completed");
}

// go next lesson
function goNext() {
  const total = lessons[currentSection].length;

  if (currentLesson < total - 1) {
    currentLesson++;
    loadLesson(currentSection, currentLesson);
  } else {
    openAssignment(currentSection);
  }
}

// go previous lesson
function goPrev() {
  if (currentLesson > 0) {
    currentLesson--;
    loadLesson(currentSection, currentLesson);
  }
}

// open assignment
function openAssignment(sec) {
  document.getElementById("lesson-title").innerText = `Assignment for Section ${sec}`;
  document.getElementById("video-container").innerHTML = "";
  document.getElementById("assignment-box").style.display = "block";
  document.getElementById("comments-box").style.display = "none";
  document.getElementById("assign-title").innerText = `Assignment ${sec}.1`;
  document.getElementById("assign-desc").innerText = "Write code and upload it.";
}

// submit assignment
function submitAssignment() {
  document.getElementById("subConfirm").innerText = "Assignment submitted ✔";
}

// post comment
function postComment() {
  const text = document.getElementById("comment-input").value;
  if (text.trim() === "") return;
  document.getElementById("comment-list").innerHTML += `<p>• ${text}</p>`;
  document.getElementById("comment-input").value = "";
}
