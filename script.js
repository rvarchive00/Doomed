
const envelopeScreen = document.getElementById("envelopeScreen");
const envelopeButton = document.getElementById("envelopeButton");

const welcome = document.getElementById("welcome");
const story = document.getElementById("story");

const startButton = document.getElementById("startButton");
const backButton = document.getElementById("backButton");
const nextButton = document.getElementById("nextButton");

const chapterContent = document.getElementById("chapterContent");
const chapterNumber = document.getElementById("chapterNumber");
const chapterTitle = document.getElementById("chapterTitle");
const chapterText = document.getElementById("chapterText");
const chapterProgress = document.getElementById("chapterProgress");
const progressBar = document.getElementById("progressBar");

const chapters = [
    { title: "The Beginning", text: "" },
    { title: "The Unexpected Ride", text: "" },
    { title: "The Familiar Route", text: "" },
    { title: "Little Things", text: "" },
    { title: "Something to Tell You", text: "" }
];

let currentChapter = 0;
let transitionTimer = null;
let envelopeOpened = false;

function openEnvelope() {
    if (envelopeOpened) return;

    envelopeOpened = true;
    envelopeButton.classList.add("open");

    setTimeout(function () {
        envelopeScreen.classList.add("hidden");
        welcome.classList.remove("hidden");
    }, 1200);
}

envelopeButton.addEventListener("click", openEnvelope);

envelopeButton.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openEnvelope();
    }
});

function updateChapter(index) {
    const chapter = chapters[index];

    chapterNumber.textContent =
        "CHAPTER " + String(index + 1).padStart(2, "0");

    chapterTitle.textContent = chapter.title;
    chapterText.textContent = chapter.text;

    chapterProgress.textContent =
        (index + 1) + " of " + chapters.length;

    progressBar.style.width =
        ((index + 1) / chapters.length * 100) + "%";

    backButton.style.visibility =
        index === 0 ? "hidden" : "visible";

    nextButton.textContent =
        index === chapters.length - 1 ? "Finish →" : "Continue →";
}

function showChapter(index) {
    clearTimeout(transitionTimer);

    chapterContent.classList.add("changing");

    transitionTimer = setTimeout(function () {
        updateChapter(index);
        chapterContent.classList.remove("changing");
    }, 300);
}

startButton.addEventListener("click", function () {
    welcome.classList.add("hidden");
    story.classList.remove("hidden");

    currentChapter = 0;
    updateChapter(currentChapter);
});

nextButton.addEventListener("click", function () {
    if (currentChapter < chapters.length - 1) {
        currentChapter++;
        showChapter(currentChapter);
    } else {
        chapterContent.classList.add("changing");

        transitionTimer = setTimeout(function () {
            chapterNumber.textContent = "THE END";
            chapterTitle.textContent = "Thank You";
            chapterText.textContent = "";

            chapterProgress.textContent = "";
            progressBar.style.width = "100%";

            nextButton.style.display = "none";
            backButton.style.visibility = "visible";

            chapterContent.classList.remove("changing");
        }, 300);
    }
});

backButton.addEventListener("click", function () {
    if (currentChapter > 0) {
        currentChapter--;
        showChapter(currentChapter);
    }
});
