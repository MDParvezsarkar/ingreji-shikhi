const books = [
  { class: "১ম", title: "বাংলা প্রথম পত্র", subject: "বাংলা", chapters: 18, cover: "#f7cfc5" },
  { class: "১ম", title: "প্রাথমিক গণিত", subject: "গণিত", chapters: 22, cover: "#cfd9ff" },
  { class: "২য়", title: "আমার বাংলাদেশ", subject: "প্রাথমিক বিজ্ঞান", chapters: 16, cover: "#c9eadc" },
  { class: "২য়", title: "ইংরেজি", subject: "English", chapters: 20, cover: "#f4e2a9" },
  { class: "৩য়", title: "বাংলা বই", subject: "বাংলা", chapters: 24, cover: "#f2d2bc" },
  { class: "৪র্থ", title: "গণিত", subject: "গণিত", chapters: 28, cover: "#cfdfff" },
  { class: "৫ম", title: "প্রাথমিক বিজ্ঞান", subject: "বিজ্ঞান", chapters: 26, cover: "#cbebdf" },
  { class: "৬ষ্ঠ", title: "জ্যামিতি ও পরিমাপ", subject: "গণিত", chapters: 24, cover: "#d2dcff" },
  { class: "৬ষ্ঠ", title: "বিজ্ঞান", subject: "বিজ্ঞান", chapters: 20, cover: "#bfe7d5" },
  { class: "৭ম", title: "বীজগণিত", subject: "গণিত", chapters: 18, cover: "#f2d7c3" },
  { class: "৮ম", title: "সাধারণ বিজ্ঞান", subject: "বিজ্ঞান", chapters: 21, cover: "#cce4ec" },
  { class: "৯ম", title: "পদার্থবিজ্ঞান", subject: "বিজ্ঞান", chapters: 16, cover: "#decff5" },
  { class: "১০ম", title: "উচ্চতর গণিত", subject: "গণিত", chapters: 23, cover: "#f1d9aa" }
];

const allClasses = ["সব", "১ম", "২য়", "৩য়", "৪র্থ", "৫ম", "৬ষ্ঠ", "৭ম", "৮ম", "৯ম", "১০ম"];
let selectedClass = "সব";

const classTabs = document.querySelector("#classTabs");
const bookGrid = document.querySelector("#bookGrid");
const lessonSearch = document.querySelector("#lessonSearch");

function renderTabs() {
  classTabs.innerHTML = allClasses.map(item =>
    `<button type="button" role="tab" class="${item === selectedClass ? "active" : ""}" aria-selected="${item === selectedClass}" data-class="${item}">${item === "সব" ? "সব শ্রেণি" : item + " শ্রেণি"}</button>`
  ).join("");
}

function renderBooks() {
  const query = lessonSearch.value.trim().toLowerCase();
  const filtered = books.filter(book =>
    (selectedClass === "সব" || book.class === selectedClass) &&
    (!query || `${book.title} ${book.subject} ${book.class}`.toLowerCase().includes(query))
  );
  bookGrid.innerHTML = filtered.length ? filtered.map((book, index) => `
    <article class="book-card" tabindex="0" data-index="${books.indexOf(book)}">
      <div class="book-cover" style="--cover:${book.cover}">
        <div class="book-symbol">${book.subject.slice(0, 2)}</div>
      </div>
      <div class="book-info">
        <small>${book.class} শ্রেণি · ${book.subject}</small>
        <h3>${book.title}</h3>
        <div><span>${book.chapters} অধ্যায়</span><span>শুরু করুন →</span></div>
      </div>
    </article>
  `).join("") : `<p class="empty-state">কোনো বই পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন।</p>`;
}

renderTabs();
renderBooks();

classTabs.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  selectedClass = button.dataset.class;
  renderTabs();
  renderBooks();
});
lessonSearch.addEventListener("input", renderBooks);

const lessonModal = document.querySelector("#lessonModal");
const modalTitle = document.querySelector("#modalTitle");
const modalText = document.querySelector("#modalText");
const modalKicker = document.querySelector("#modalKicker");
const quizQuestion = document.querySelector("#quizQuestion");
const quizAnswers = document.querySelector("#quizAnswers");
const quizResult = document.querySelector("#quizResult");

const quizzes = [
  { question: "৭ + ৩ = কত?", answers: ["৮", "৯", "১০", "১২"], correct: 2, note: "ঠিক! যোগফল হলো ১০।" },
  { question: "পানি কোন অবস্থায় থাকে?", answers: ["কঠিন ও তরল", "শুধু গ্যাস", "শুধু কঠিন", "আরও আলো"], correct: 0, note: "খুব ভালো—পানি সাধারণত তরল অবস্থায় থাকে।" },
  { question: "বাংলাদেশের রাজধানীর নাম কী?", answers: ["খুলনা", "ঢাকা", "চট্টগ্রাম", "রাজশাহী"], correct: 1, note: "ঠিক বলেছেন! রাজধানী ঢাকা।" }
];

function openLesson(book) {
  const quiz = quizzes[Math.floor(Math.random() * quizzes.length)];
  modalKicker.textContent = `${book.class} শ্রেণি · ${book.subject}`;
  modalTitle.textContent = book.title;
  modalText.textContent = `এই পাঠে আমরা ${book.subject} বিষয়ের মূল ধারণা সহজ উদাহরণে বুঝব। নিচের প্রশ্নটি সমাধান করে আজকের সেশন শুরু করুন।`;
  quizQuestion.textContent = quiz.question;
  quizResult.textContent = "";
  quizAnswers.innerHTML = quiz.answers.map((answer, index) =>
    `<button type="button" data-answer="${index}">${answer}</button>`
  ).join("");
  quizAnswers.dataset.correct = quiz.correct;
  quizAnswers.dataset.note = quiz.note;
  lessonModal.classList.add("open");
  lessonModal.setAttribute("aria-hidden", "false");
}

bookGrid.addEventListener("click", event => {
  const card = event.target.closest(".book-card");
  if (card) openLesson(books[Number(card.dataset.index)]);
});
bookGrid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.closest(".book-card")) {
    event.preventDefault();
    openLesson(books[Number(event.target.closest(".book-card").dataset.index)]);
  }
});

quizAnswers.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const selected = Number(button.dataset.answer);
  const correct = Number(quizAnswers.dataset.correct);
  [...quizAnswers.children].forEach(child => child.disabled = true);
  button.classList.add(selected === correct ? "correct" : "wrong");
  quizAnswers.children[correct].classList.add("correct");
  quizResult.textContent = selected === correct ? quizAnswers.dataset.note : "উত্তরটি আরেকবার দেখুন—সবুজ বিকল্পটি সঠিক উত্তর।";
});

function closeModal() {
  lessonModal.classList.remove("open");
  lessonModal.setAttribute("aria-hidden", "true");
}
document.querySelector("#closeModal").addEventListener("click", closeModal);
lessonModal.addEventListener("click", event => { if (event.target === lessonModal) closeModal(); });

document.querySelector("#randomLesson").addEventListener("click", () => openLesson(books[Math.floor(Math.random() * books.length)]));
document.querySelector("#startDaily").addEventListener("click", () => openLesson({ class: "৬ষ্ঠ", subject: "বিজ্ঞান", title: "পদার্থের অবস্থার রহস্য" }));

const tutorPanel = document.querySelector("#tutorPanel");
const tutorBackdrop = document.querySelector("#tutorBackdrop");
function openTutor() {
  tutorPanel.classList.add("open");
  tutorBackdrop.classList.add("open");
  tutorPanel.setAttribute("aria-hidden", "false");
  document.querySelector("#chatInput").focus();
}
function closeTutor() {
  tutorPanel.classList.remove("open");
  tutorBackdrop.classList.remove("open");
  tutorPanel.setAttribute("aria-hidden", "true");
}
document.querySelector("#openTutor").addEventListener("click", openTutor);
document.querySelector("#closeTutor").addEventListener("click", closeTutor);
tutorBackdrop.addEventListener("click", closeTutor);

const chatMessages = document.querySelector("#chatMessages");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function tutorReply(question) {
  const text = question.toLowerCase();
  if (text.includes("কুইজ")) return "আজকের কুইজ: ৯ ও ৬ যোগ করলে কত হয়? উত্তর মনে করে একটি মন্তব্যে বলো।";
  if (text.includes("মোটিভেশন") || text.includes("motiv")) return "আজ একটু পড়লেই বড় পরিবর্তন হবে। ছোট লক্ষ্য বেছে নাও—২০ মিনিট মনোযোগ দিয়ে এক অধ্যায় শেষ করো!";
  if (text.includes("গণিত") || text.includes("math")) return "গণিত সহজ করতে প্রথমে সূত্রটি লিখো, দেওয়া তথ্যগুলো চিহ্নিত করো, তারপর ধাপে ধাপে হিসাব করো। কোন অধ্যায়ে আটকে গেছো?";
  if (text.includes("বিজ্ঞান") || text.includes("পদার্থ")) return "পদার্থের তিনটি সাধারণ অবস্থা হলো কঠিন, তরল ও গ্যাস। পারমাণবিক গঠন বা ভৌত পরিবর্তন নিয়ে প্রশ্ন করো।";
  if (text.includes("ইংরেজি") || text.includes("english")) return "ইংরেজি শেখার জন্য প্রতিদিন ৫টি নতুন শব্দ লিখে বাক্যে ব্যবহার করো। তোমার চাওয়া শব্দের উদাহরণ আমি দিতে পারি।";
  if (text.includes("পড়া") || text.includes("পাঠ")) return "কোন বইয়ের কোন অধ্যায় বুঝতে সমস্যার হচ্ছে—বইয়ের নাম বা অধ্যায়ের শিরোনাম বলো। আমি সহজ ভাষায় ব্যাখ্যা করব।";
  return "চমৎকার প্রশ্ন। তোমার ক্লাস, বিষয় এবং যেটা বুঝতে চাইছো সেটা একটু নির্দিষ্ট করে বলো—তাহলে ধাপে ধাপে ব্যাখ্যা করব।";
}

chatForm.addEventListener("submit", event => {
  event.preventDefault();
  const value = chatInput.value.trim();
  if (!value) return;
  addMessage(value, "user");
  chatInput.value = "";
  setTimeout(() => addMessage(tutorReply(value), "bot"), 450);
});

document.querySelectorAll(".quick-prompts button").forEach(button => {
  button.addEventListener("click", () => {
    chatInput.value = button.textContent;
    chatForm.dispatchEvent(new Event("submit", { cancelable: true }));
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
    closeTutor();
  }
});
