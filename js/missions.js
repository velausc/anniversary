
/* =========================================================
   THE RIFT — ANNIVERSARY EVENT
   MISSION PROGRESSION
========================================================= */


/* =========================================================
   GLOBAL MISSION STATE
========================================================= */

const TOTAL_MISSIONS = 3;
const STORAGE_KEY = "theRiftCompletedMissions";

let completedMissions = [];

try {
    completedMissions = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
    ) || [];
} catch {
    completedMissions = [];
}

completedMissions = [
    ...new Set(completedMissions)
];
/* MIGRATE OLD MISSION 03 ID */

if (completedMissions.includes("the-duo")) {

    completedMissions = completedMissions.map(id =>
        id === "the-duo" ? "summoners-rift" : id
    );

    completedMissions = [
        ...new Set(completedMissions)
    ];

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(completedMissions)
    );
}

/* =========================================================
   FIRST CONTACT — OBJECTIVE STATE
========================================================= */

let firstContactComplete =
    localStorage.getItem("firstContactStage1Complete") === "true";

let secondContactComplete =
    localStorage.getItem("firstContactStage2Complete") === "true";

let thirdContactComplete =
    localStorage.getItem("firstContactStage3Complete") === "true";


/* =========================================================
   MISSION 02 — OBJECTIVE STATE
========================================================= */

let mission02Stage1Complete =
    localStorage.getItem("mission02Stage1Complete") === "true";

let mission02Stage2Complete =
    localStorage.getItem("mission02Stage2Complete") === "true";


/* =========================================================
   VALIDATE SAVED PROGRESS
========================================================= */

// The Archives is completed when both objectives are complete.
// First Contact cannot be completed without all three objectives.

if (!thirdContactComplete) {
    completedMissions = completedMissions.filter(
        mission => mission !== "first-contact"
    );
}

if (
    localStorage.getItem("mission02Stage2Complete") === "true" &&
    !completedMissions.includes("the-archives")
) {
    completedMissions.push("the-archives");
}


/* =========================================================
   SHARED HELPERS
========================================================= */

function replayCompletionPanel(panel) {
    if (!panel) return;

    panel.classList.remove("active");

    void panel.offsetWidth;

    panel.classList.add("active");
}


function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================================
   COLLECTION — HIDE PAGE CONTENT BEHIND COLLECTIBLE
========================================================= */

function toggleCollectionVisibility(hide) {
    const collectionPage = document.getElementById("page-collection");

    if (!collectionPage) return;

    collectionPage.classList.toggle("collectible-open", hide);
}

/* =========================================================
   UPDATE PROGRESS DISPLAY
========================================================= */

function updateProgress() {

    const count = completedMissions.length;

    const percentage = Math.round(
        (count / TOTAL_MISSIONS) * 100
    );

    const progressCount = document.getElementById("progressCount");
    const progressFill = document.getElementById("progressFill");
    const progressPercent = document.getElementById("progressPercent");

    if (progressCount) {
        progressCount.textContent =
            `${count} / ${TOTAL_MISSIONS} MISSIONS`;
    }

    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }

    if (progressPercent) {
        progressPercent.textContent = `${percentage}%`;
    }

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(completedMissions)
    );
}


/* =========================================================
   UPDATE MISSION BOARD
========================================================= */

function updateMissionCards() {

    const mission01 = document.querySelector(
        '.mission-entry[data-page="mission-01"]'
    );

    const mission02 = document.querySelector(
        '.mission-entry[data-page="mission-02"]'
    );

    const mission03 = document.querySelector(
        '.mission-entry[data-page="mission-03"]'
    );


    /* FIRST CONTACT */

    if (mission01) {

        const completed =
            completedMissions.includes("first-contact");

        const status = mission01.querySelector(".mission-status");

        mission01.classList.toggle("completed", completed);
        mission01.classList.remove("locked");

        if (status) {
            status.textContent = completed
                ? "COMPLETED"
                : "AVAILABLE";
        }
    }


    /* THE ARCHIVES */

    if (mission02) {

        const completed =
            completedMissions.includes("the-archives");

        const unlocked =
            completedMissions.includes("first-contact");

        const status = mission02.querySelector(".mission-status");

        mission02.classList.toggle("locked", !unlocked);
        mission02.classList.toggle("completed", completed);

        if (status) {
            status.textContent = completed
                ? "COMPLETED"
                : unlocked
                    ? "AVAILABLE"
                    : "LOCKED";
        }
    }


    /* MISSION 03 */

    if (mission03) {

        const unlocked =
            completedMissions.includes("the-archives");

        const completed =
            completedMissions.includes("summoners-rift");

        const status = mission03.querySelector(".mission-status");

        mission03.classList.toggle("locked", !unlocked);
        mission03.classList.toggle("completed", completed);

        if (status) {
            status.textContent = completed
                ? "COMPLETED"
                : unlocked
                    ? "AVAILABLE"
                    : "LOCKED";
        }
    }
}


/* =========================================================
   THE MORELLONOMICON — UPDATE COLLECTION
========================================================= */

function updateArchivesBook() {

    const item = document.getElementById("archives-book");
    const status = document.getElementById("archives-book-status");

    if (!item || !status) return;

    const unlocked =
        completedMissions.includes("the-archives") &&
        localStorage.getItem("mission02Stage2Complete") === "true";

    item.hidden = !unlocked;

    item.classList.toggle("unlocked", unlocked);
    item.classList.toggle("locked", !unlocked);

    item.disabled = !unlocked;

    status.innerHTML = '<span>✦</span> UNLOCKED';
}

/* =========================================================
   THE PERFECT DUO — UPDATE COLLECTION
========================================================= */

function updatePerfectDuo() {

    const item = document.getElementById("perfect-duo");
    const status = document.getElementById("perfect-duo-status");

    if (!item || !status) return;

    const unlocked =
        completedMissions.includes("summoners-rift") &&
        localStorage.getItem("mission03Objective03Complete") === "true";

    item.hidden = !unlocked;

    item.classList.toggle("unlocked", unlocked);
    item.classList.toggle("locked", !unlocked);

    item.disabled = !unlocked;

    status.innerHTML = unlocked
    ? '<span>✦</span> UNLOCKED'
    : '<span>✦</span> CLASSIFIED';
}
/* =========================================================
   COMPLETE A MISSION
========================================================= */

function completeMission(missionId) {

    if (!missionId) return;

    if (
        missionId === "first-contact" &&
        localStorage.getItem("firstContactStage3Complete") !== "true"
    ) {
        return;
    }

    if (
        missionId === "the-archives" &&
        localStorage.getItem("mission02Stage2Complete") !== "true"
    ) {
        return;
    }

    if (!completedMissions.includes(missionId)) {

        if (completedMissions.length >= TOTAL_MISSIONS) return;

        completedMissions.push(missionId);

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(completedMissions)
        );
    }

    updateProgress();
    updateMissionCards();

   updateKeepsake();
    if (missionId === "first-contact") {
    updateSummonersKey();
}
    if (missionId === "the-archives") {
    updateArchivesBook();
}

if (missionId === "summoners-rift") {
    updatePerfectDuo();
}

    console.log(`Mission completed: ${missionId}`);
}

window.completeMission = completeMission;


/* =========================================================
   FIRST CONTACT — UPDATE OBJECTIVES
========================================================= */

function updateFirstContactObjectives() {

    const stage1 = document.querySelector(
        '[data-mission-open="1"]'
    );

    const stage2 = document.querySelector(
        '[data-mission-open="2"]'
    );

    const stage3 = document.querySelector(
        '[data-mission-open="3"]'
    );

    const objectiveCount = document.querySelector(
        ".mission-objective-heading span:last-child"
    );


    /* OBJECTIVE 01 */

    stage1?.classList.toggle(
        "completed",
        firstContactComplete
    );

    const status1 = stage1?.querySelector(".stage-status");

    if (status1) {
        status1.textContent = firstContactComplete
            ? "COMPLETED"
            : "AVAILABLE";
    }

    document.querySelector(
        "#mission-story-1 .mission-story-panel"
    )?.classList.toggle(
        "completed-hidden",
        firstContactComplete
    );

    const completion1 = document.getElementById(
        "first-contact-completion"
    );

    if (firstContactComplete) {
        completion1?.classList.add("active");
    }


    /* OBJECTIVE 02 */

    stage2?.classList.toggle(
        "locked",
        !firstContactComplete
    );

    stage2?.classList.toggle(
        "completed",
        secondContactComplete
    );

    const status2 = stage2?.querySelector(".stage-status");

    if (status2) {
        status2.textContent = secondContactComplete
            ? "COMPLETED"
            : firstContactComplete
                ? "AVAILABLE"
                : "LOCKED";
    }

    document.querySelector(
        "#mission-story-2 .archive-quiz-panel"
    )?.classList.toggle(
        "completed-hidden",
        secondContactComplete
    );

    const completion2 = document.getElementById(
        "archive-completion-panel"
    );

    if (secondContactComplete) {
        completion2?.classList.add("active");
    }


    /* OBJECTIVE 03 */

    stage3?.classList.toggle(
        "locked",
        !secondContactComplete
    );

    stage3?.classList.toggle(
        "completed",
        thirdContactComplete
    );

    const status3 = stage3?.querySelector(".stage-status");

    if (status3) {
        status3.textContent = thirdContactComplete
            ? "COMPLETED"
            : secondContactComplete
                ? "AVAILABLE"
                : "LOCKED";
    }

    document.querySelector(
        "#mission-story-3 .archive-memory-panel"
    )?.classList.toggle(
        "completed-hidden",
        thirdContactComplete
    );

    const completion3 = document.getElementById(
        "archive-memory-completion"
    );

    const missionCompletion = document.getElementById(
        "first-contact-mission-completion"
    );

    if (thirdContactComplete) {

        completion3?.classList.remove("active");

        if (missionCompletion) {
            missionCompletion.hidden = false;
            missionCompletion.classList.add("active");
        }

        completeMission("first-contact");

    } else {

        completion3?.classList.remove("active");

        if (missionCompletion) {
            missionCompletion.hidden = true;
            missionCompletion.classList.remove("active");
        }
    }


    /* OBJECTIVE COUNTER */

    const count =
        Number(firstContactComplete) +
        Number(secondContactComplete) +
        Number(thirdContactComplete);

    if (objectiveCount) {
        objectiveCount.textContent =
            `${count} / 3 COMPLETED`;
    }

    updateMissionCards();
}


/* =========================================================
   FIRST CONTACT — OBJECTIVE NAVIGATION
========================================================= */

const objectivesScreen = document.getElementById(
    "mission-objectives-screen"
);

const firstContactCompletionPanels = {
    1: "first-contact-completion",
    2: "archive-completion-panel",
    3: "archive-memory-completion"
};

document.querySelectorAll("[data-mission-open]").forEach(objective => {

    objective.addEventListener("click", () => {

        if (objective.classList.contains("locked")) return;

        const number = Number(objective.dataset.missionOpen);

        const targetScreen = document.getElementById(
            `mission-story-${number}`
        );

        if (!targetScreen) return;

        const completionId =
            firstContactCompletionPanels[number];

        const completionPanel = completionId
            ? document.getElementById(completionId)
            : null;

        const isCompleted = [
            firstContactComplete,
            secondContactComplete,
            thirdContactComplete
        ][number - 1];

        objectivesScreen?.classList.remove("active");

        targetScreen.classList.remove("active");

        completionPanel?.classList.remove("active");

        void targetScreen.offsetWidth;

        targetScreen.classList.add("active");

        if (isCompleted && completionPanel) {

            if (number === 3) {

                const missionCompletion = document.getElementById(
                    "first-contact-mission-completion"
                );

                if (missionCompletion) {
                    missionCompletion.hidden = false;
                    replayCompletionPanel(missionCompletion);
                }

            } else {
                replayCompletionPanel(completionPanel);
            }
        }

        scrollToTop();
    });
});


/* =========================================================
   FIRST CONTACT — BACK TO OBJECTIVES
========================================================= */

document.querySelectorAll("[data-mission-back]").forEach(button => {

    button.addEventListener("click", () => {

        if (button.closest("#archive-memory-completion")) {

            document.getElementById(
                "archive-memory-completion"
            )?.classList.remove("active");

            const missionCompletion = document.getElementById(
                "first-contact-mission-completion"
            );

            if (missionCompletion) {
                missionCompletion.hidden = false;
                missionCompletion.classList.add("active");
            }

            scrollToTop();
            return;
        }

        button.closest(".mission-screen")?.classList.remove("active");

        objectivesScreen?.classList.add("active");

        scrollToTop();
    });
});


/* =========================================================
   FIRST CONTACT — OBJECTIVE 01
   SAVE FIRST IMPRESSION
========================================================= */

const firstImpressionForm = document.getElementById(
    "first-impression-form"
);

if (firstImpressionForm) {

    const answerField = document.getElementById(
        "first-impression-answer"
    );

    const statusMessage = document.getElementById(
        "first-impression-status"
    );

    const submitButton = firstImpressionForm.querySelector("button");

    const savedAnswer = localStorage.getItem(
        "firstImpressionAnswer"
    );

    if (savedAnswer && answerField) {
        answerField.value = savedAnswer;
    }

    if (firstContactComplete && submitButton) {
        submitButton.textContent = "COMPLETED ✓";
        submitButton.disabled = true;
    }

    firstImpressionForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();

            if (!answerField || !submitButton) return;

            const answer = answerField.value.trim();

            if (!answer || firstContactComplete) return;

            submitButton.disabled = true;
            submitButton.textContent = "SENDING...";

            if (statusMessage) {
                statusMessage.textContent =
                    "Sending your answer...";
            }

            try {

                const response = await fetch(
                    "https://formsubmit.co/ajax/karzis002@gmail.com",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "Accept": "application/json"
                        },
                        body: JSON.stringify({
                            answer,
                            _subject: "The Rift — First Impression",
                            _template: "table"
                        })
                    }
                );

                const responseText = await response.text();

                console.log(
                    "FormSubmit response:",
                    response.status,
                    responseText
                );

                if (!response.ok) {
                    throw new Error(
                        `HTTP ${response.status}: ${responseText}`
                    );
                }

                const result = JSON.parse(responseText);

                if (
                    result.success === "false" ||
                    result.success === false
                ) {
                    throw new Error(
                        result.message ||
                        "FormSubmit rejected the submission."
                    );
                }

                localStorage.setItem(
                    "firstImpressionAnswer",
                    answer
                );

                localStorage.setItem(
                    "firstContactStage1Complete",
                    "true"
                );

                firstContactComplete = true;

                updateFirstContactObjectives();

                if (statusMessage) {
                    statusMessage.textContent = "";
                }

                submitButton.textContent = "COMPLETED ✓";

                console.log("Objective 01 completed!");

            } catch (error) {

                console.error(
                    "First impression submission error:",
                    error
                );

                if (statusMessage) {
                    statusMessage.textContent = error.message;
                }

                submitButton.disabled = false;

                submitButton.innerHTML =
                    'SAVE & COMPLETE <span>→</span>';
            }
        }
    );
}


/* =========================================================
   OBJECTIVE 01 — RETURN FROM COMPLETION
========================================================= */

document.querySelectorAll(
    "[data-mission-completion-back]"
).forEach(button => {

    button.addEventListener("click", () => {

        document.getElementById(
            "first-contact-completion"
        )?.classList.remove("active");

        document.getElementById(
            "mission-story-1"
        )?.classList.remove("active");

        objectivesScreen?.classList.add("active");

        scrollToTop();
    });
});


/* =========================================================
   FIRST CONTACT — OBJECTIVE 02 QUIZ
========================================================= */

const archiveQuestions = document.querySelectorAll(
    ".archive-question"
);

const archiveCheckButton = document.getElementById(
    "archive-check-button"
);

const archiveStatus = document.getElementById(
    "archive-quiz-status"
);


archiveQuestions.forEach(question => {

    const answers = question.querySelectorAll(
        ".archive-answer"
    );

    answers.forEach(answer => {

        answer.addEventListener("click", () => {

            if (secondContactComplete) return;

            answers.forEach(option => {
                option.classList.remove(
                    "selected",
                    "correct",
                    "incorrect"
                );
            });

            answer.classList.add("selected");

            if (archiveStatus) {
                archiveStatus.textContent = "";
            }
        });
    });
});


if (archiveCheckButton) {

    archiveCheckButton.addEventListener("click", () => {

        if (secondContactComplete) return;

        let allCorrect = true;
        let allAnswered = true;

        archiveQuestions.forEach(question => {

            const selected = question.querySelector(
                ".archive-answer.selected"
            );

            const correct = question.querySelector(
                '[data-answer="correct"]'
            );

            if (!selected) {
                allAnswered = false;
                return;
            }

            if (selected.dataset.answer !== "correct") {

                allCorrect = false;

                selected.classList.add("incorrect");
                correct?.classList.add("correct");

            } else {

                selected.classList.add("correct");
            }
        });


        if (!allAnswered) {

            if (archiveStatus) {
                archiveStatus.textContent =
                    "Answer all three questions before continuing.";
            }

            return;
        }


        if (!allCorrect) {

            if (archiveStatus) {
                archiveStatus.textContent =
                    "Not quite! Take another look and try again.";
            }

            return;
        }


        localStorage.setItem(
            "firstContactStage2Complete",
            "true"
        );

        secondContactComplete = true;

        updateFirstContactObjectives();

        if (archiveStatus) {
            archiveStatus.textContent = "";
        }

        console.log("Objective 02 completed!");
    });
}


/* =========================================================
   FIRST CONTACT — OBJECTIVE 03
   NO FILTER — ARCHIVE DISCOVERY
========================================================= */

const archiveEntries = document.querySelectorAll(
    "[data-archive-entry]"
);

const archiveMemoryStatus = document.getElementById(
    "archive-memory-status"
);

const ARCHIVE_STORAGE_KEY = "firstContactArchiveEntries";

let discoveredArchives = [];

try {
    discoveredArchives = JSON.parse(
        localStorage.getItem(ARCHIVE_STORAGE_KEY)
    ) || [];
} catch {
    discoveredArchives = [];
}

discoveredArchives = [
    ...new Set(discoveredArchives.map(String))
];


function updateArchiveMemoryStatus() {

    if (archiveMemoryStatus) {
        archiveMemoryStatus.textContent =
            `${discoveredArchives.length} / 3 ARCHIVES DISCOVERED`;
    }
}


function completeArchiveObjective() {

    if (thirdContactComplete) return;

    if (discoveredArchives.length < 3) return;

    const allClosed = [...archiveEntries].every(
        item => !item.open
    );

    if (!allClosed) return;

    thirdContactComplete = true;

    localStorage.setItem(
        "firstContactStage3Complete",
        "true"
    );

    updateFirstContactObjectives();

    console.log("Objective 03 completed!");
}


archiveEntries.forEach(entry => {

    const entryNumber = String(
        entry.dataset.archiveEntry
    );

    if (discoveredArchives.includes(entryNumber)) {
        entry.open = true;
    }

    entry.addEventListener("toggle", () => {

        if (thirdContactComplete) return;

        if (
            entry.open &&
            !discoveredArchives.includes(entryNumber)
        ) {

            discoveredArchives.push(entryNumber);

            discoveredArchives = [
                ...new Set(discoveredArchives)
            ];

            localStorage.setItem(
                ARCHIVE_STORAGE_KEY,
                JSON.stringify(discoveredArchives)
            );

            updateArchiveMemoryStatus();
        }

        const allDiscovered =
            discoveredArchives.length >= 3;

        const allClosed = [...archiveEntries].every(
            item => !item.open
        );

        if (allDiscovered && allClosed) {
            completeArchiveObjective();
        }
    });
});

updateArchiveMemoryStatus();


/* =========================================================
   THE FIRST KEEPSAKE — FINAL COLLECTIBLE
========================================================= */

function updateKeepsake() {

    const item = document.getElementById("first-keepsake");
    const status = document.getElementById("keepsake-status");

    if (!item || !status) return;

    const unlocked =
    completedMissions.includes("first-contact") &&
    completedMissions.includes("the-archives") &&
    completedMissions.includes("summoners-rift");

    item.hidden = !unlocked;

    item.classList.toggle("unlocked", unlocked);
    item.classList.toggle("locked", !unlocked);

    item.disabled = !unlocked;

    status.innerHTML = unlocked
        ? '<span>✦</span> UNLOCKED'
        : '<span>✧</span> LOCKED';
}
/* =========================================================
   THE FIRST KEY — UNLOCK STATE
========================================================= */

function updateSummonersKey() {

    const item = document.getElementById("summoners-key");
    const status = document.getElementById("summoners-key-status");

    if (!item || !status) return;

    const unlocked =
        completedMissions.includes("first-contact") &&
        localStorage.getItem("firstContactStage3Complete") === "true";

    item.hidden = !unlocked;

    item.classList.toggle("unlocked", unlocked);
    item.classList.toggle("locked", !unlocked);

    item.disabled = !unlocked;

    status.innerHTML = '<span>✦</span> UNLOCKED';
}
/* =========================================================
   THE FIRST KEY — ELEMENTS
========================================================= */

const summonersKeyItem = document.getElementById(
    "summoners-key"
);

const summonersKeyOverlay = document.getElementById(
    "summoners-key-overlay"
);

const closeSummonersKey = document.getElementById(
    "close-summoners-key"
);

const openSummonersKey = document.getElementById(
    "open-summoners-key"
);

const summonersKeyContent = document.getElementById(
    "summoners-key-content"
);
/* =========================================================
   THE FIRST KEY — OPEN & CLOSE
========================================================= */

function showSummonersKey() {

    if (!completedMissions.includes("first-contact")) return;

    if (
        localStorage.getItem("firstContactStage3Complete") !== "true"
    ) {
        return;
    }

    openSummonersKey?.classList.remove("opened");

    if (openSummonersKey) {
        openSummonersKey.style.display = "";
    }

    summonersKeyContent?.setAttribute("hidden", "");

    toggleCollectionVisibility(true);

forbiddenQuestOverlay?.classList.add("collectible-obscured");

summonersKeyOverlay?.classList.add("active");

    document.body.style.overflow = "hidden";
}



function hideSummonersKey() {

    if (!summonersKeyOverlay?.classList.contains("active")) return;

    summonersKeyOverlay.classList.add("closing");
closeSummonersKey?.setAttribute("hidden", "");
    setTimeout(() => {

        summonersKeyOverlay.classList.remove("active", "closing");

        forbiddenQuestOverlay?.classList.remove("collectible-obscured");

        toggleCollectionVisibility(false);

        document.body.style.overflow = "";

        openSummonersKey?.classList.remove("opened");

        if (openSummonersKey) {
            openSummonersKey.style.display = "";
        }

        summonersKeyContent?.setAttribute("hidden", "");

    }, 400);
}


/* EVENT LISTENERS */

summonersKeyItem?.addEventListener(
    "click",
    showSummonersKey
);

closeSummonersKey?.addEventListener(
    "click",
    hideSummonersKey
);

summonersKeyOverlay?.addEventListener("click", event => {

    if (event.target === summonersKeyOverlay) {
        hideSummonersKey();
    }
});
openSummonersKey?.addEventListener("click", () => {
    summonersKeyContent?.removeAttribute("hidden");
    closeSummonersKey?.removeAttribute("hidden");

    openSummonersKey.style.display = "none";
});

/* KEYBOARD */

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        summonersKeyOverlay?.classList.contains("active")
    ) {
        hideSummonersKey();
    }
});
const keepsakeItem = document.getElementById(
    "first-keepsake"
);

const keepsakeOverlay = document.getElementById(
    "keepsake-overlay"
);

const closeKeepsake = document.getElementById(
    "close-keepsake"
);

const openKeepsake = document.getElementById(
    "open-keepsake"
);

const keepsakeLetter = document.getElementById(
    "keepsake-letter"
);

const keepsakeHint = document.getElementById(
    "keepsake-hint"
);

// =========================================================
// OPEN KEEPSAKE
// =========================================================

function showKeepsake() {

    if (!keepsakeItem || keepsakeItem.hidden) return;

    if (
        completedMissions.length < TOTAL_MISSIONS ||
        !completedMissions.includes("first-contact") ||
        !completedMissions.includes("the-archives")
    ) {
        return;
    }

    // Reset previous animations and states.
    keepsakeOverlay?.classList.remove("closing");

    openKeepsake?.classList.remove("opened");

    if (openKeepsake) {
        openKeepsake.style.display = "";
    }

    keepsakeLetter?.classList.remove("open");

    if (keepsakeHint) {
        keepsakeHint.textContent = "A little memory, kept safe.";
    }

    toggleCollectionVisibility(true);

    keepsakeOverlay?.classList.add("active");

    document.body.style.overflow = "hidden";
}


// =========================================================
// CLOSE KEEPSAKE — ANIMATED
// =========================================================

function hideKeepsake() {

    if (
        !keepsakeOverlay ||
        !keepsakeOverlay.classList.contains("active") ||
        keepsakeOverlay.classList.contains("closing")
    ) return;

    keepsakeOverlay.classList.add("closing");

    setTimeout(() => {

        keepsakeOverlay.classList.remove("active", "closing");

        toggleCollectionVisibility(false);

        document.body.style.overflow = "";

    }, 750);
}


// =========================================================
// KEEPSAKE — OPENING THE LETTER
// =========================================================

openKeepsake?.addEventListener("click", () => {

    if (openKeepsake.classList.contains("opened")) return;

    openKeepsake.classList.add("opened");

    if (keepsakeHint) {
        keepsakeHint.textContent = "A little something, just for you.";
    }

    setTimeout(() => {

        keepsakeLetter?.classList.add("open");

        openKeepsake.style.display = "none";

        keepsakeLetter?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 650);
});


// =========================================================
// KEEPSAKE — EVENT LISTENERS
// =========================================================

// Open from Collection
keepsakeItem?.addEventListener("click", showKeepsake);

// Close button
closeKeepsake?.addEventListener("click", hideKeepsake);

// Close by clicking outside
keepsakeOverlay?.addEventListener("click", event => {

    if (event.target === keepsakeOverlay) {
        hideKeepsake();
    }
});

// Close with Escape
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        hideKeepsake();
    }
});

/* =========================================================
   THE MORELLONOMICON — DIGITAL FLIPBOOK
========================================================= */

const archivesBookItem = document.getElementById("archives-book");
const archivesBookOverlay = document.getElementById("archives-book-overlay");
const forbiddenQuestOverlay = document.getElementById("forbidden-quest-overlay");
const closeArchivesBook = document.getElementById("close-archives-book");
const openArchivesBook = document.getElementById("open-archives-book");
const archivesBookOpening = document.getElementById("archives-book-opening");
const archivesBookPages = document.getElementById("archives-book-pages");
let archivesSpreads = [];
let currentArchivesSpread = 0;
let archivesBookInitialized = false;
let archivesBookAnimating = false;

/* =========================================================
   THE PERFECT DUO — COLLECTION
========================================================= */

const perfectDuoItem = document.getElementById("perfect-duo");
const perfectDuoOverlay = document.getElementById("perfect-duo-overlay");
const closePerfectDuo = document.getElementById("close-perfect-duo");
const openPerfectDuo = document.getElementById("open-perfect-duo");
const perfectDuoOpening = document.getElementById("perfect-duo-opening");
const perfectDuoContent = document.getElementById("perfect-duo-content");
const perfectDuoName = document.getElementById("perfect-duo-name");
const perfectDuoSavedBuilds = document.getElementById("perfect-duo-saved-builds");
let perfectDuoRevealTimer = null;


/* BUILD THE BOOK */

function buildArchivesBook() {

    if (!archivesBookPages || archivesBookInitialized) return;

    const introduction = archivesBookPages.querySelector(
        ".archives-book-introduction"
    );

    const entries = [
        ...archivesBookPages.querySelectorAll(".archives-book-entry")
    ];

    const ending = archivesBookPages.querySelector(
        ".archives-book-ending"
    );

    if (!introduction || entries.length !== 5 || !ending) {
        console.error("The Morellonomicon is missing some archive content.");
        return;
    }

    archivesBookPages.replaceChildren();
    archivesSpreads = [];


    /* CREATE A SINGLE BOOK PAGE */

    function createPage(content, extraClass = "") {

        const page = document.createElement("div");

        page.className = `archives-book-page ${extraClass}`;

        page.appendChild(content);

        return page;
    }


    /* CREATE A TWO-PAGE SPREAD */

    function createSpread(leftContent, rightContent, spreadClass = "") {

        const spread = document.createElement("div");

        spread.className = `archives-book-spread ${spreadClass}`;

        spread.appendChild(leftContent);
        spread.appendChild(rightContent);

        archivesBookPages.appendChild(spread);

        archivesSpreads.push(spread);
    }


    /* INTRODUCTION SPREAD */

    const titlePage = document.createElement("div");

    titlePage.className =
        "archives-book-page archives-book-title-page";

    titlePage.innerHTML = `
        <span class="book-page-decoration">✦</span>
        <span class="book-page-label">THE ARCHIVES · VOLUME I</span>
        <h3>FRAGMENTS<br>OF US</h3>
        <div class="book-page-divider"></div>
        <p>Five little memories, preserved in the pages of our own story.</p>
        <span class="book-page-number">I</span>
    `;

    createSpread(
        createPage(introduction, "archives-intro-page"),
        titlePage,
        "archives-intro-spread"
    );


    /* MEMORY SPREADS */

    for (let i = 0; i < entries.length; i += 2) {

        const leftPage = createPage(
            entries[i],
            "archives-memory-page"
        );

        const rightPage = entries[i + 1]
            ? createPage(entries[i + 1], "archives-memory-page")
            : createPage(ending, "archives-ending-page");

        createSpread(leftPage, rightPage);
    }


    /* NAVIGATION */

    const navigation = document.createElement("div");

    navigation.className = "archives-book-navigation";

    navigation.innerHTML = `
        <button type="button" class="book-arrow book-previous"
                aria-label="Previous pages">&#8592;</button>

        <span class="book-page-indicator"></span>

        <button type="button" class="book-arrow book-next"
                aria-label="Next pages">&#8594;</button>
    `;

    archivesBookPages.appendChild(navigation);

    navigation.querySelector(".book-previous").addEventListener(
        "click",
        previousArchivesSpread
    );

    navigation.querySelector(".book-next").addEventListener(
        "click",
        nextArchivesSpread
    );


    /* IMPORTANT: HIDE EVERY SPREAD EXCEPT THE FIRST */

    archivesSpreads.forEach((spread, index) => {
        spread.hidden = index !== 0;
    });

    archivesBookInitialized = true;

    updateArchivesSpread();
}


/* UPDATE PAGE NUMBER AND ARROWS */

function updateArchivesSpread() {

    const indicator = archivesBookPages?.querySelector(
        ".book-page-indicator"
    );

    const previous = archivesBookPages?.querySelector(
        ".book-previous"
    );

    const next = archivesBookPages?.querySelector(
        ".book-next"
    );

    if (indicator) {
        indicator.textContent =
            `SPREAD ${currentArchivesSpread + 1} / ${archivesSpreads.length}`;
    }

    if (previous) {
        previous.disabled = currentArchivesSpread === 0;
    }

    if (next) {
        next.disabled =
            currentArchivesSpread === archivesSpreads.length - 1;
    }
}


/* TURN THE PAGE */


function turnArchivesPage(direction) {

    if (archivesBookAnimating) return;

    const nextIndex = currentArchivesSpread + direction;

    if (nextIndex < 0 || nextIndex >= archivesSpreads.length) return;

    const currentSpread = archivesSpreads[currentArchivesSpread];
    const nextSpread = archivesSpreads[nextIndex];

    if (!currentSpread || !nextSpread) return;

    const goingForward = direction === 1;

    // Forward: turn the right page.
    // Backward: turn the left page.
    const turningPage = goingForward
        ? currentSpread.children[1]
        : currentSpread.children[0];

    if (!turningPage) return;

    archivesBookAnimating = true;

    // Reveal the next spread underneath.
    nextSpread.hidden = false;

    currentSpread.classList.add("archives-spread-turning");
    nextSpread.classList.add("archives-spread-under");

    // Reset any previous animation.
    turningPage.classList.remove(
        "page-turn-forward",
        "page-turn-back"
    );

    void turningPage.offsetWidth;

    // Animate ONLY the individual page.
    turningPage.classList.add(
        goingForward ? "page-turn-forward" : "page-turn-back"
    );

    currentArchivesSpread = nextIndex;

    updateArchivesSpread();

    turningPage.addEventListener("animationend", function finishTurn(event) {

    if (event.target !== turningPage) return;

    currentSpread.hidden = true;

    currentSpread.classList.remove("archives-spread-turning");
    nextSpread.classList.remove("archives-spread-under");

    turningPage.classList.remove(
        "page-turn-forward",
        "page-turn-back"
    );

    archivesBookAnimating = false;

}, { once: true });
}


/* NEXT / PREVIOUS */

function nextArchivesSpread() {
    turnArchivesPage(1);
}

function previousArchivesSpread() {
    turnArchivesPage(-1);
}
/* OPEN THE PERFECT DUO */

function showPerfectDuo() {

    if (!completedMissions.includes("summoners-rift")) return;

    if (
        localStorage.getItem("mission03Objective03Complete") !== "true"
    ) {
        return;
    }

    openPerfectDuo?.classList.remove("opened");

    if (openPerfectDuo) {
        openPerfectDuo.style.display = "";
    }

    if (perfectDuoOpening) {
        perfectDuoOpening.hidden = false;
    }

    if (perfectDuoContent) {
        perfectDuoContent.hidden = true;
    }

    closePerfectDuo?.setAttribute("hidden", "");

    toggleCollectionVisibility(true);

    forbiddenQuestOverlay?.classList.add("collectible-obscured");

    perfectDuoOverlay?.classList.add("active");

    document.body.style.overflow = "hidden";
}
/* REVEAL THE PERFECT DUO */

async function openPerfectDuoReveal() {

    if (!perfectDuoOpening || !perfectDuoContent) return;

    const cover = document.getElementById("open-perfect-duo");

    if (!cover || cover.classList.contains("opened")) return;

    cover.classList.add("opened");

    perfectDuoRevealTimer = setTimeout(async () => {

        perfectDuoOpening.hidden = true;
        perfectDuoContent.hidden = false;

        closePerfectDuo?.removeAttribute("hidden");

        perfectDuoName.textContent =
            localStorage.getItem("mission03DuoName") || "THE PERFECT DUO";

        perfectDuoSavedBuilds.innerHTML = "";

        const playerOneReview = document.createElement("div");
        playerOneReview.classList.add("duo-review-player");
        playerOneReview.id = "perfect-duo-player-one";

        const playerTwoReview = document.createElement("div");
        playerTwoReview.classList.add("duo-review-player");
        playerTwoReview.id = "perfect-duo-player-two";

        perfectDuoSavedBuilds.append(
            playerOneReview,
            playerTwoReview
        );

        await Promise.all([
            renderDuoPlayerReview("playerOne", playerOneReview),
            renderDuoPlayerReview("playerTwo", playerTwoReview)
        ]);

    }, 900);
}
/* CLOSE THE PERFECT DUO */

function hidePerfectDuo() {

    clearTimeout(perfectDuoRevealTimer);
    perfectDuoRevealTimer = null;

    closePerfectDuo?.setAttribute("hidden", "");

    perfectDuoOverlay?.classList.remove("active");

    forbiddenQuestOverlay?.classList.remove("collectible-obscured");

    toggleCollectionVisibility(false);

    document.body.style.overflow = "";

    openPerfectDuo?.classList.remove("opened");

    if (openPerfectDuo) {
        openPerfectDuo.style.display = "";
    }

    if (perfectDuoOpening) {
        perfectDuoOpening.hidden = false;
    }

    if (perfectDuoContent) {
        perfectDuoContent.hidden = true;
    }
}
/* PERFECT DUO EVENT LISTENERS */

perfectDuoItem?.addEventListener("click", showPerfectDuo);

openPerfectDuo?.addEventListener(
    "click",
    openPerfectDuoReveal
);

closePerfectDuo?.addEventListener(
    "click",
    hidePerfectDuo
);

perfectDuoOverlay?.addEventListener("click", event => {

    if (event.target === perfectDuoOverlay) {
        hidePerfectDuo();
    }

});


/* PERFECT DUO KEYBOARD CONTROLS */

document.addEventListener("keydown", event => {

    if (!perfectDuoOverlay?.classList.contains("active")) return;

    if (event.key === "Escape") {
        hidePerfectDuo();
    }

});
/* OPEN COLLECTIBLE */


function showArchivesBook() {

    if (!completedMissions.includes("the-archives")) return;

    if (
        localStorage.getItem("mission02Stage2Complete") !== "true"
    ) {
        return;
    }

    // Reset the cover so it is visible every time.
    openArchivesBook?.classList.remove("opened");

    if (openArchivesBook) {
        openArchivesBook.style.display = "";
    }

    // Reset the book to its closed state.
    archivesBookOpening.hidden = false;
    archivesBookPages.hidden = true;

    currentArchivesSpread = 0;
    archivesBookAnimating = false;

    toggleCollectionVisibility(true);

forbiddenQuestOverlay?.classList.add("collectible-obscured");

archivesBookOverlay?.classList.add("active");

    document.body.style.overflow = "hidden";
}


/* OPEN THE BOOK */

function openArchivesBookPages() {

    if (!archivesBookOpening || !archivesBookPages) return;

    buildArchivesBook();

    if (!archivesBookInitialized) return;

    const cover = document.getElementById("open-archives-book");

    if (!cover || cover.classList.contains("opened")) return;

    currentArchivesSpread = 0;
    archivesBookAnimating = false;

    archivesSpreads.forEach((spread, index) => {
        spread.hidden = index !== 0;
    });

    updateArchivesSpread();

    // Play the book-opening animation.
    cover.classList.add("opened");

    setTimeout(() => {
    archivesBookOpening.hidden = true;
    archivesBookPages.hidden = false;

    closeArchivesBook?.removeAttribute("hidden");
}, 900);
}


/* CLOSE COLLECTIBLE */


/* CLOSE COLLECTIBLE */

function hideArchivesBook() {

    if (!archivesBookOverlay) return;

    // Prevent repeated closing attempts.
    if (archivesBookOverlay.classList.contains("closing")) return;

    // Start the closing animation.
    archivesBookOverlay.classList.add("closing");

    if (closeArchivesBook) {
        closeArchivesBook.disabled = true;
    }

    // Wait for the animation before hiding and resetting everything.
    setTimeout(() => {

        closeArchivesBook?.setAttribute("hidden", "");

        archivesBookOverlay.classList.remove("active", "closing");

        forbiddenQuestOverlay?.classList.remove("collectible-obscured");

        toggleCollectionVisibility(false);

        document.body.style.overflow = "";

        // Reset the cover for the next opening.
        openArchivesBook?.classList.remove("opened");

        if (openArchivesBook) {
            openArchivesBook.style.display = "";
        }

        if (archivesBookOpening) {
            archivesBookOpening.hidden = false;
        }

        if (archivesBookPages) {
            archivesBookPages.hidden = true;
        }

        // Reset all spreads.
        archivesSpreads.forEach((spread, index) => {

            spread.hidden = index !== 0;

            spread.classList.remove(
                "archives-spread-turning",
                "archives-spread-under"
            );

            spread.querySelectorAll(".page-turn-forward, .page-turn-back")
                .forEach(page => {
                    page.classList.remove(
                        "page-turn-forward",
                        "page-turn-back"
                    );
                });

        });

        currentArchivesSpread = 0;
        archivesBookAnimating = false;

        if (closeArchivesBook) {
            closeArchivesBook.disabled = false;
        }

    }, 650);
}

/* EVENT LISTENERS */

archivesBookItem?.addEventListener("click", showArchivesBook);

openArchivesBook?.addEventListener(
    "click",
    openArchivesBookPages
);

closeArchivesBook?.addEventListener(
    "click",
    hideArchivesBook
);

archivesBookOverlay?.addEventListener("click", event => {

    if (event.target === archivesBookOverlay) {
        hideArchivesBook();
    }
});


/* KEYBOARD CONTROLS */

document.addEventListener("keydown", event => {

    if (!archivesBookOverlay?.classList.contains("active")) return;

    if (event.key === "Escape") {
        hideArchivesBook();
        return;
    }

    if (archivesBookPages?.hidden) return;

    if (event.key === "ArrowRight") {
        nextArchivesSpread();
    }

    if (event.key === "ArrowLeft") {
        previousArchivesSpread();
    }
});


/* =========================================================
   MISSION 02 — THE ARCHIVES
   OBJECTIVE NAVIGATION
========================================================= */

function openMission02Objective(number) {

    const objectiveNumber = Number(number);

    // Objective 02 requires Objective 01.

    if (
        objectiveNumber === 2 &&
        !mission02Stage1Complete
    ) {
        return;
    }


    // Hide all Mission 02 screens.

    document.querySelectorAll(
        "#page-mission-02 .mission-screen"
    ).forEach(screen => {
        screen.classList.remove("active");
    });


    // Hide all completion panels.

    const panelIds = [
        "mission-02-fragments-completion",
        "mission-02-timeline-completion",
        "mission-02-final-completion"
    ];

    panelIds.forEach(id => {

        const panel = document.getElementById(id);

        if (!panel) return;

        panel.hidden = true;
        panel.classList.remove("active");
    });


    /* OBJECTIVE 01 — LOST FRAGMENTS */

    if (objectiveNumber === 1) {

        const screen = document.getElementById(
            "mission-02-story-1"
        );

        const storyPanel = screen?.querySelector(
            ".mission-story-panel"
        );

        const completionPanel = document.getElementById(
            "mission-02-fragments-completion"
        );

        screen?.classList.add("active");

        if (mission02Stage1Complete) {

            if (storyPanel) {
                storyPanel.hidden = true;
            }

            if (completionPanel) {
                completionPanel.hidden = false;
                completionPanel.classList.add("active");
            }

        } else {

            if (storyPanel) {
                storyPanel.hidden = false;
            }
        }

        scrollToTop();
        return;
    }


    /* OBJECTIVE 02 — THE TIMELINE */

    if (objectiveNumber === 2) {

        if (mission02Stage2Complete) {

            const finalPanel = document.getElementById(
                "mission-02-final-completion"
            );

            if (finalPanel) {
                finalPanel.hidden = false;
                finalPanel.classList.add("active");
            }

        } else {

            document.getElementById(
                "mission-02-story-2"
            )?.classList.add("active");
        }

        scrollToTop();
        return;
    }


    // Invalid objective number.

    document.getElementById(
        "mission-02-objectives-screen"
    )?.classList.add("active");
}


/* =========================================================
   MISSION 02 — OBJECTIVE CLICK HANDLER
========================================================= */

document.addEventListener("click", event => {

    const stage = event.target.closest(".mission-stage");

    if (!stage) return;

    if (!stage.closest("#page-mission-02")) return;

    if (stage.classList.contains("locked")) return;

    const number = stage.getAttribute(
        "data-mission-02-open"
    );

    if (!number) {

        console.error(
            "This Mission 02 element has no data-mission-02-open attribute."
        );

        return;
    }

    openMission02Objective(number);
});


/* =========================================================
   MISSION 02 — RETURN TO OBJECTIVES
========================================================= */

function returnToMission02Objectives() {

    document.querySelectorAll(
        "#page-mission-02 .mission-screen"
    ).forEach(screen => {
        screen.classList.remove("active");
    });


    const panelIds = [
        "mission-02-fragments-completion",
        "mission-02-timeline-completion",
        "mission-02-final-completion"
    ];

    panelIds.forEach(id => {

        const panel = document.getElementById(id);

        if (!panel) return;

        panel.classList.remove("active");
        panel.hidden = true;
    });


    document.getElementById(
        "mission-02-objectives-screen"
    )?.classList.add("active");

    scrollToTop();
}


document.querySelectorAll(
    "#page-mission-02 [data-mission-02-back], " +
    "#page-mission-02 [data-mission-02-completion-back]"
).forEach(button => {

    button.addEventListener(
        "click",
        returnToMission02Objectives
    );
});


/* =========================================================
   MISSION 02 — UPDATE OBJECTIVES
========================================================= */

function updateMission02Objectives() {

    const stage1 = document.querySelector(
        '#page-mission-02 [data-mission-02-open="1"]'
    );

    const stage2 = document.querySelector(
        '#page-mission-02 [data-mission-02-open="2"]'
    );

    const counter = document.querySelector(
        "#page-mission-02 .mission-objective-heading span:last-child"
    );

    const status1 = stage1?.querySelector(".stage-status");
    const status2 = stage2?.querySelector(".stage-status");


    /* OBJECTIVE 01 */

    stage1?.classList.toggle(
        "completed",
        mission02Stage1Complete
    );

    stage2?.classList.toggle(
        "locked",
        !mission02Stage1Complete
    );

    if (status1) {
        status1.textContent = mission02Stage1Complete
            ? "COMPLETED"
            : "AVAILABLE";
    }


    /* OBJECTIVE 02 */

    stage2?.classList.toggle(
        "completed",
        mission02Stage2Complete
    );

    if (status2) {
        status2.textContent = mission02Stage2Complete
            ? "COMPLETED"
            : mission02Stage1Complete
                ? "AVAILABLE"
                : "LOCKED";
    }


    /* COMPLETION PANELS */

    const completion1 = document.getElementById(
        "mission-02-fragments-completion"
    );

    const completion2 = document.getElementById(
        "mission-02-timeline-completion"
    );

    const finalPanel = document.getElementById(
        "mission-02-final-completion"
    );

    [completion1, completion2, finalPanel].forEach(panel => {

        if (!panel) return;

        panel.hidden = true;
        panel.classList.remove("active");
    });


    /* OBJECTIVE COUNTER */

    const count =
        Number(mission02Stage1Complete) +
        Number(mission02Stage2Complete);

    if (counter) {
        counter.textContent =
            `${count} / 2 COMPLETED`;
    }

    updateMissionCards();
}


/* =========================================================
   MISSION 02 — COMPLETE OBJECTIVES
========================================================= */

function completeMission02Objective(number) {

    number = Number(number);


    /* OBJECTIVE 01 */

    if (number === 1) {

        if (mission02Stage1Complete) return;

        mission02Stage1Complete = true;

        localStorage.setItem(
            "mission02Stage1Complete",
            "true"
        );
    }


    /* OBJECTIVE 02 */

    if (number === 2) {

        if (!mission02Stage1Complete) return;

        if (mission02Stage2Complete) return;

        mission02Stage2Complete = true;

        localStorage.setItem(
            "mission02Stage2Complete",
            "true"
        );

        completeMission("the-archives");
    }


    updateMission02Objectives();


    // Show Objective 01's completion panel.

    if (number === 1) {
        openMission02Objective(1);
    }

    console.log(
        `Mission 02 objective ${number} completed!`
    );
}


/* =========================================================
   MISSION 02 — OBJECTIVE 01
   THE PICTURE ARCHIVE
   EMAIL MEMORY SUBMISSIONS
========================================================= */

const pictureQuestions = {
    2: "What was the name of the Roblox game we used to play together?",
    3: "What was I doing when I took this picture?",
    5: "What did I make this rose out of?"
};

const pictureStoragePrefix = "mission02Picture";


/* RESTORE PREVIOUS SUBMISSIONS */

function updatePictureSubmissionDisplay() {

    Object.keys(pictureQuestions).forEach(number => {

        const savedAnswer = localStorage.getItem(
            `${pictureStoragePrefix}${number}`
        );

        const textarea = document.querySelector(
            `[data-picture-answer="${number}"]`
        );

        const button = document.querySelector(
            `[data-picture-submit="${number}"]`
        );

        if (savedAnswer && textarea) {
            textarea.value = savedAnswer;
            textarea.disabled = true;
        }

        if (savedAnswer && button) {
            button.textContent = "SUBMITTED ✓";
            button.disabled = true;
        }
    });
}


/* SUBMIT INDIVIDUAL MEMORY */

Object.keys(pictureQuestions).forEach(number => {

    const textarea = document.querySelector(
        `[data-picture-answer="${number}"]`
    );

    const button = document.querySelector(
        `[data-picture-submit="${number}"]`
    );

    const feedback = button
        ?.closest(".picture-challenge-content")
        ?.querySelector(".picture-feedback");

    if (!textarea || !button) return;

    button.addEventListener("click", async () => {

        if (mission02Stage1Complete) return;

        const answer = textarea.value.trim();

        if (!answer) {

            if (feedback) {
                feedback.textContent =
                    "Please write something before submitting.";
            }

            return;
        }

        if (
            localStorage.getItem(
                `${pictureStoragePrefix}${number}`
            ) !== null
        ) {
            return;
        }

        button.disabled = true;
        button.textContent = "SENDING...";

        if (feedback) {
            feedback.textContent = "Sending your memory...";
        }

        try {

            const response = await fetch(
                "https://formsubmit.co/ajax/karzis002@gmail.com",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },

                    body: JSON.stringify({

                        picture: `Fragment ${number}`,

                        question: pictureQuestions[number],

                        answer: answer,

                        _subject: `The Rift — Picture Archive · Fragment ${number}`,

                        _template: "table"
                    })
                }
            );

            const responseText = await response.text();

            console.log(
                "Picture submission response:",
                response.status,
                responseText
            );

            if (!response.ok) {
                throw new Error(
                    `HTTP ${response.status}: ${responseText}`
                );
            }

            const result = JSON.parse(responseText);

            if (
                result.success === false ||
                result.success === "false"
            ) {
                throw new Error(
                    result.message ||
                    "FormSubmit rejected the submission."
                );
            }


            /* SAVE SUCCESSFUL SUBMISSION */

            localStorage.setItem(
                `${pictureStoragePrefix}${number}`,
                answer
            );

            textarea.disabled = true;

            button.textContent = "SUBMITTED ✓";

            if (feedback) {
                feedback.textContent = "";
            }


            /* CHECK ALL THREE SUBMISSIONS */

            const allSubmitted = Object.keys(
                pictureQuestions
            ).every(key =>
                localStorage.getItem(
                    `${pictureStoragePrefix}${key}`
                ) !== null
            );

            if (allSubmitted) {

                completeMission02Objective(1);

                console.log(
                    "Picture Archive — Objective 01 completed!"
                );
            }

        } catch (error) {

            console.error(
                "Picture submission error:",
                error
            );

            button.disabled = false;
            button.textContent = "SUBMIT MEMORY →";

            if (feedback) {
                feedback.textContent =
                    "Something went wrong. Please try again.";
            }
        }
    });
});


/* RESTORE SUBMISSION STATES ON PAGE LOAD */

updatePictureSubmissionDisplay();


/* =========================================================
   MISSION 02 — OBJECTIVE 02
   THE PICTURE TIMELINE
========================================================= */

const timelineContainer = document.getElementById(
    "mission-02-timeline-container"
);

if (timelineContainer) {

    const memoryButtons = timelineContainer.querySelectorAll(
        ".timeline-memory"
    );

    const timelineSlots = timelineContainer.querySelectorAll(
        ".timeline-slot"
    );

    const timelineCount = document.getElementById(
        "timeline-count"
    );

    const resetButton = document.getElementById(
        "timeline-reset"
    );

    const submitButton = document.getElementById(
        "timeline-submit"
    );


    /* CORRECT CHRONOLOGICAL ORDER */

    const correctTimelineOrder = ["2", "3", "1", "5", "4"];


    /* PICTURE INFORMATION */

    const timelineMemories = {

        "1": {
            title: "THE ROBLOX INCIDENT",
            image: "assets/images/archive-01.png"
        },

        "2": {
            title: "THE FORKLIFT OBBY ADVENTURE",
            image: "assets/images/archive-02.png"
        },

        "3": {
            title: "A LITTLE PIECE OF MY WORLD",
            image: "assets/images/archive-03.png"
        },

        "4": {
            title: "THE MASTER PROMOTION",
            image: "assets/images/archive-04.png"
        },

        "5": {
            title: "A LITTLE GIFT FROM NATURE",
            image: "assets/images/archive-05.png"
        }
    };


    /* TIMELINE STATE */

    let selectedMemory = null;

    let selectedMemories = [
        null,
        null,
        null,
        null,
        null
    ];


    /* UPDATE TIMELINE DISPLAY */

    function updateTimeline() {

        timelineSlots.forEach((slot, index) => {

            const memoryId = selectedMemories[index];

            const content = slot.querySelector(
                ".timeline-slot-content"
            );

            const status = slot.querySelector(
                ".timeline-slot-status"
            );

            if (!content || !status) return;


            if (memoryId) {

                const memory = timelineMemories[memoryId];

                slot.classList.add("filled");

                content.innerHTML = `
                    <strong>${memory.title}</strong>
                    <small>Memory placed</small>
                `;

                status.textContent = "PLACED";

                slot.dataset.memory = memoryId;

            } else {

                const positionNames = [
                    "FIRST IN THE STORY",
                    "SECOND IN THE STORY",
                    "THIRD IN THE STORY",
                    "FOURTH IN THE STORY",
                    "LAST IN THE STORY"
                ];

                slot.classList.remove("filled");
                slot.classList.remove("wrong");

                content.innerHTML = `
                    <strong>${positionNames[index]}</strong>
                    <small>Choose a memory...</small>
                `;

                status.textContent = "EMPTY";

                delete slot.dataset.memory;
            }
        });


        /* UPDATE PROGRESS */

        const placedCount = selectedMemories.filter(
            memory => memory !== null
        ).length;

        if (timelineCount) {
            timelineCount.textContent =
                `${placedCount} / 5 PLACED`;
        }


        /* UPDATE PICTURE BUTTONS */

        memoryButtons.forEach(button => {

            const memoryId = button.dataset.memory;

            button.classList.toggle(
                "selected",
                selectedMemory === memoryId
            );

            button.classList.toggle(
                "placed",
                selectedMemories.includes(memoryId)
            );

            button.disabled = mission02Stage2Complete;
        });


        /* UPDATE SLOT SELECTION */

        timelineSlots.forEach(slot => {

            slot.classList.toggle(
                "awaiting-selection",
                selectedMemory !== null
            );

            slot.disabled = mission02Stage2Complete;
        });


        if (submitButton) {
            submitButton.disabled =
                mission02Stage2Complete;
        }

        if (resetButton) {
            resetButton.disabled =
                mission02Stage2Complete;
        }
    }


    /* SELECT A PICTURE */

    memoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            if (mission02Stage2Complete) return;

            const memoryId = button.dataset.memory;

            selectedMemory =
                selectedMemory === memoryId
                    ? null
                    : memoryId;

            updateTimeline();
        });
    });


    /* ASSIGN PICTURE TO TIMELINE POSITION */

    timelineSlots.forEach(slot => {

        slot.addEventListener("click", () => {

            if (mission02Stage2Complete) return;

            const slotIndex =
                Number(slot.dataset.slot) - 1;

            const existingMemory =
                selectedMemories[slotIndex];


            /* REMOVE PICTURE IF NOTHING IS SELECTED */

            if (selectedMemory === null) {

                if (existingMemory) {

                    selectedMemories[slotIndex] = null;

                    updateTimeline();
                }

                return;
            }


            /* REMOVE SELECTED PICTURE FROM ITS OLD SLOT */

            const previousIndex =
                selectedMemories.indexOf(selectedMemory);

            if (previousIndex !== -1) {
                selectedMemories[previousIndex] = null;
            }


            /* PLACE SELECTED PICTURE IN NEW SLOT */

            selectedMemories[slotIndex] = selectedMemory;

            selectedMemory = null;

            updateTimeline();
        });
    });


    /* RESET TIMELINE */

    resetButton?.addEventListener("click", () => {

        if (mission02Stage2Complete) return;

        selectedMemory = null;

        selectedMemories = [
            null,
            null,
            null,
            null,
            null
        ];

        timelineContainer.querySelector(
            ".timeline-feedback"
        )?.remove();

        updateTimeline();
    });


    /* SUBMIT TIMELINE */

    submitButton?.addEventListener("click", () => {

        if (mission02Stage2Complete) return;

        let feedback = timelineContainer.querySelector(
            ".timeline-feedback"
        );


        /* CREATE FEEDBACK ELEMENT */

        if (!feedback) {

            feedback = document.createElement("p");

            feedback.className = "timeline-feedback";

            feedback.setAttribute(
                "aria-live",
                "polite"
            );

            submitButton.after(feedback);
        }


        /* CHECK ALL FIVE POSITIONS */

        const allPlaced = selectedMemories.every(
            memory => memory !== null
        );

        if (!allPlaced) {

            feedback.textContent =
                "PLACE ALL FIVE PICTURES BEFORE CONFIRMING.";

            feedback.className =
                "timeline-feedback wrong";

            return;
        }


        /* CHECK CHRONOLOGICAL ORDER */

        const isCorrect = selectedMemories.every(
            (memory, index) =>
                memory === correctTimelineOrder[index]
        );


        if (!isCorrect) {

            feedback.textContent =
                "NOT QUITE. SOME MEMORIES ARE OUT OF ORDER. TRY AGAIN.";

            feedback.className =
                "timeline-feedback wrong";

            timelineSlots.forEach((slot, index) => {

                slot.classList.toggle(
                    "wrong",
                    selectedMemories[index] !==
                    correctTimelineOrder[index]
                );
            });

            return;
        }


        /* SUCCESS */

        feedback.textContent =
            "TIMELINE RESTORED. ALL MEMORIES ARE IN ORDER.";

        feedback.className =
            "timeline-feedback correct";

        submitButton.disabled = true;

        memoryButtons.forEach(button => {
            button.disabled = true;
        });

        timelineSlots.forEach(slot => {
            slot.classList.remove("wrong");
        });


        /* COMPLETE OBJECTIVE 02 */

        completeMission02Objective(2);


        /* DISPLAY FINAL MISSION COMPLETION */

        document.getElementById(
            "mission-02-story-2"
        )?.classList.remove("active");


        const finalPanel = document.getElementById(
            "mission-02-final-completion"
        );

        if (finalPanel) {
            console.log("OPENING COMPLETION PANEL", finalPanel);
            finalPanel.hidden = false;

console.log("Completion panel:", finalPanel);
console.log("Panel visible:", !finalPanel.hidden);
        }

        console.log(
            "Mission 02 — THE ARCHIVES completed!"
        );
    });


    /* INITIALIZE */

    updateTimeline();
}


/* =========================================================
   INITIALIZE THE RIFT
========================================================= */

updateProgress();
updateMissionCards();

updateFirstContactObjectives();
updateMission02Objectives();

updateKeepsake();
updateSummonersKey();
updateArchivesBook();
updatePerfectDuo();
console.log(
    "THE RIFT — Client initialized successfully."
);


/* =========================================================
   THE FORBIDDEN QUEST — SECRET OVERLAY + QUIZ
========================================================= */

(() => {

    function initializeForbiddenQuest() {

        const entrance = document.getElementById(
            "open-forbidden-quest"
        );

        const overlay = document.getElementById(
            "forbidden-quest-overlay"
        );

        const closeButton = document.getElementById(
            "close-forbidden-quest"
        );

        const intro = document.getElementById(
            "forbidden-intro"
        );

        const quizScreen = document.getElementById(
            "forbidden-quiz-screen"
        );

        const beginButton = document.getElementById(
            "begin-forbidden-quest"
        );

        const questionCount = document.getElementById(
            "forbidden-question-count"
        );

        const progressFill = document.getElementById(
            "forbidden-quiz-progress-fill"
        );

        const categoryElement = document.getElementById(
            "forbidden-question-category"
        );

        const questionElement = document.getElementById(
            "forbidden-question-text"
        );

        const answerList = document.getElementById(
            "forbidden-answer-list"
        );

        const scoreElement = document.getElementById(
            "forbidden-quiz-score"
        );

        const confirmButton = document.getElementById(
            "forbidden-confirm-answer"
        );

        const questionPanel = document.querySelector(
            ".forbidden-question-panel"
        );

        if (
            !entrance ||
            !overlay ||
            !closeButton ||
            !intro ||
            !quizScreen ||
            !beginButton ||
            !questionCount ||
            !progressFill ||
            !categoryElement ||
            !questionElement ||
            !answerList ||
            !confirmButton ||
            !questionPanel
        ) {
            console.error(
                "Forbidden Quest: Missing required HTML elements."
            );
            return;
        }


        /* =====================================================
           QUIZ CONFIGURATION
        ===================================================== */

        const PASSING_SCORE = 12;
        const TOTAL_QUESTIONS = 15;

        const questions = [

            /* 01 — ZERI */

            {
                category: "CHAMPION MECHANICS · ZERI",

                question:
                    "Zeri activates E before entering a fight. She then uses R and begins firing Q through a frontline target toward the enemy carries. Which statement best describes how her empowered Q works during this window?",

                answers: [
                    "E empowers exactly three Q casts, regardless of how quickly she fires them.",

                    "E empowers Q for five seconds, allowing piercing shots while secondary targets take modified damage and don't receive on-hit or on-attack effects.",

                    "E empowers every Q until Zeri's ultimate ends, but only if the first target is a champion.",

                    "E makes every target hit by Q receive the full damage and on-hit effects of the first target."
                ],

                correct: 1,

                explanation:
                    "Spark Surge grants five seconds of empowered Burst Fire. The old three-cast limitation was removed. Secondary targets take modified damage and do not receive attack effects."
            },


            /* 02 — ZERI */

            {
                category: "CHAMPION MECHANICS · ZERI",

                question:
                    "Zeri has just used E and wants to maximize her immediate damage output. Which interaction is particularly important when planning her next attack?",

                answers: [
                    "E resets her basic attack timer and Burst Fire's cooldown.",

                    "E resets her ultimate cooldown if it hits at least two champions.",

                    "E grants an additional Q charge for every champion hit during the dash.",

                    "E refreshes her passive charge and converts her next basic attack into true damage."
                ],

                correct: 0,

                explanation:
                    "Spark Surge resets both her basic attack timer and Q cooldown. Using this correctly helps avoid wasting attack time."
            },


            /* 03 — YUNARA */

            {
                category: "CHAMPION MECHANICS · YUNARA",

                question:
                    "Yunara activates R while both W and E are on cooldown. She uses the empowered abilities, and her ultimate eventually expires. Which description of the cooldown interactions is correct?",

                answers: [
                    "Both W and E are fully reset only when the ultimate expires.",

                    "W is reset on entry, while E receives a cooldown reduction on exit.",

                    "W has its remaining cooldown reduced by 80%, while E is reset, and those interactions happen both on entry and exit.",

                    "Neither ability receives a cooldown interaction until Yunara casts Q."
                ],

                correct: 2,

                explanation:
                    "R reduces W's remaining cooldown by 80% and resets E's cooldown on both entering and leaving Transcendent State."
            },


            /* 04 — ZERI */

            {
                category: "ITEMS & MECHANICS · ZERI",

                question:
                    "Zeri reaches the attack-speed cap. Her bonus attack speed is 150%, while 135% is required to reach that cap. How much bonus AD does her excess attack speed provide?",

                answers: [
                    "7.5 bonus AD",

                    "15 bonus AD",

                    "12 bonus AD",

                    "10.5 bonus AD"
                ],

                correct: 2,

                explanation:
                    "The excess is 15 percentage points. At the current 80% conversion rate, 15 × 0.8 = 12 bonus AD."
            },


            /* 05 — YUNARA */

            {
                category: "ITEMS & MECHANICS · YUNARA",

                question:
                    "Yunara builds critical strike chance and some AP. Her critical strikes now deal additional magic damage through her passive. Which statement correctly describes the interaction?",

                answers: [
                    "Her critical strikes convert their entire physical damage into magic damage.",

                    "Her passive adds bonus magic damage based on the critical strike's total pre-mitigation damage, with the percentage increasing by 10 points per 100 AP.",

                    "Her passive only activates when the target has less than 50% health.",

                    "Her passive adds magic damage based only on her bonus AD, not the critical strike's damage."
                ],

                correct: 1,

                explanation:
                    "Vow of the First Lands adds magic damage based on the total pre-mitigation critical strike damage. It does not simply convert her physical damage."
            },


            /* 06 — ARMOR PENETRATION */

            {
                category: "ITEMIZATION · ARMOR PENETRATION",

                question:
                    "An enemy frontline champion has substantial armor. Your team already has reliable percentage armor reduction, and your next purchase must improve your ability to damage that target. Which general itemization principle is most relevant?",

                answers: [
                    "Flat lethality always becomes more effective than percentage penetration as enemy armor increases.",

                    "Percentage armor penetration generally becomes more valuable against high-armor targets than flat lethality alone.",

                    "Critical strike chance directly ignores a percentage of the target's armor.",

                    "Attack speed reduces the target's armor each time you attack."
                ],

                correct: 1,

                explanation:
                    "Percentage penetration scales with the target's armor. Flat lethality removes a fixed amount, making percentage penetration generally more useful against heavily armored targets."
            },


            /* 07 — RUNES */

            {
                category: "RUNES & LANE MATCHUPS",

                question:
                    "You're playing a scaling marksman into a lane with repeated long-range poke. Your support cannot reliably engage, and your priority is to preserve enough health to reach your first major item without losing control of the wave. Which approach is most appropriate?",

                answers: [
                    "Prioritize a sustain-oriented setup and use short, controlled trades rather than repeatedly contesting every minion.",

                    "Prioritize an all-in damage setup and force extended trades whenever the opponent uses a poke ability.",

                    "Take a burst-focused setup and trade aggressively even when your support cannot follow up.",

                    "Ignore sustain and prioritize maximum attack speed because it automatically counters ranged poke."
                ],

                correct: 0,

                explanation:
                    "The correct choice is about matching your setup and trading pattern to the lane's actual win condition. This is not a claim that one rune page is universally best."
            },


            /* 08 — ZERI MATCHUP */

            {
                category: "TEAMFIGHTS · ZERI",

                question:
                    "The enemy composition contains Vi, Orianna and Nautilus. Your teamfight starts with Vi holding her ultimate and Nautilus threatening your approach. Your frontline is still alive, but your backline has limited protection. What is the most disciplined approach?",

                answers: [
                    "E directly into the enemy backline before Vi commits, forcing her to use her ultimate defensively.",

                    "Hold your repositioning tools, maintain a safe angle, and look for damage once the enemy's major engage tools have been committed or their access is controlled.",

                    "Use R immediately and chase whichever enemy is furthest from their team.",

                    "Focus Nautilus regardless of positioning because damaging the frontline always creates the safest fight."
                ],

                correct: 1,

                explanation:
                    "Zeri needs to respect layered engage. Committing mobility before key threats are used can leave her with no escape."
            },


            /* 09 — TEAM COMPOSITION */

            {
                category: "TEAM COMPOSITIONS · DRAFT",

                question:
                    "Your team has drafted short-range champions that rely on starting fights. The enemy has longer-range carries, reliable disengage and tools to punish predictable approaches. What is the biggest strategic problem with your composition?",

                answers: [
                    "Your team has too much physical damage, regardless of the enemy's actual defenses.",

                    "Your team may struggle to force favorable engagements because the enemy can control distance and disengage from your initiation.",

                    "Your team cannot contest neutral objectives because short-range champions deal reduced damage to monsters.",

                    "Your team must automatically split push because disengage compositions cannot defend side lanes."
                ],

                correct: 1,

                explanation:
                    "The issue is access. A composition that needs to engage can struggle against range and disengage if it lacks reliable ways to close distance or punish defensive cooldowns."
            },


            /* 10 — DAMAGE PROFILE */

            {
                category: "TEAM COMPOSITIONS · DAMAGE PROFILE",

                question:
                    "Your team already has two physical-damage threats. The enemy has begun stacking armor, and your mid-laner is choosing between a physical-damage assassin and a magic-damage champion. Both are competent picks, but the enemy's draft is already difficult for your current damage profile. What is the strongest drafting consideration?",

                answers: [
                    "Pick the assassin because physical damage always scales better into late game.",

                    "Pick the magic-damage champion if it fits the composition, forcing the enemy to account for multiple damage types.",

                    "Pick whichever champion has the highest individual lane kill potential, ignoring the rest of the draft.",

                    "Avoid magic damage because mixed damage makes itemization easier for the enemy."
                ],

                correct: 1,

                explanation:
                    "A mixed damage profile makes defensive itemization more difficult and can prevent the enemy from efficiently stacking one resistance."
            },


            /* 11 — BARON */

            {
                category: "MACRO · BARON CONTROL",

                question:
                    "Your team spots four enemies showing near Baron. Your top laner is dead, your jungler is on the opposite side of the map, and your team has no vision control around the pit. You have enough time to take a major objective elsewhere. What is the strongest decision?",

                answers: [
                    "Contest Baron immediately because four enemies showing means their fifth player cannot be nearby.",

                    "Attempt a steal without vision because the enemy is likely to rush the objective.",

                    "Take the available cross-map value rather than forcing an under-resourced contest.",

                    "Group in the river and wait until the enemy finishes Baron before deciding what to do."
                ],

                correct: 2,

                explanation:
                    "You lack the numbers, vision and Smite control needed for a reliable contest. Trading for available value is better than forcing a low-percentage fight."
            },


            /* 12 — DRAGON SETUP */

            {
                category: "MACRO · OBJECTIVE SETUP",

                question:
                    "Dragon spawns in 70 seconds. Your bot lane has a wave approaching your tower, your mid-laner has just recalled, and the enemy jungler is missing. What should your team prioritize?",

                answers: [
                    "Start Dragon immediately before the enemy can arrive.",

                    "Secure lane priority through wave management, synchronize recalls where possible, and establish vision before the spawn.",

                    "Ignore the bot wave and send all five players into the river immediately.",

                    "Wait until Dragon spawns before moving, so you don't reveal your position early."
                ],

                correct: 1,

                explanation:
                    "Objective control starts before the objective spawns. Wave priority, synchronized resets and vision create the conditions for a safer setup."
            },


            /* 13 — TEMPO */

            {
                category: "MACRO · TEMPO & RESETS",

                question:
                    "Your team wins a fight near mid lane. Two enemies are dead, but your carries are low on health and mana. Baron is not available, and the nearest outer tower is already destroyed. What is the most reliable way to convert the advantage?",

                answers: [
                    "Chase the surviving enemies into fog to maximize kills.",

                    "Recall immediately without collecting any nearby resources.",

                    "Take safe nearby resources or vision if available, then reset in time to spend your gold and arrive for the next objective.",

                    "Stay on the map until every enemy respawns, even if you have no resources left."
                ],

                correct: 2,

                explanation:
                    "A won fight creates tempo. Converting it into safe resources and a timely reset is often more valuable than overstaying for uncertain kills."
            },


            /* 14 — ARMOR CALCULATION */

            {
                category: "GENERAL KNOWLEDGE · ARMOR",

                question:
                    "A target has 150 armor. Your team applies 20% armor reduction, you have 30% percentage armor penetration, and you have 10 flat armor penetration. Assuming no other modifiers, how much effective armor remains?",

                answers: [
                    "74",

                    "80",

                    "84",

                    "95"
                ],

                correct: 0,

                explanation:
                    "150 × 0.8 = 120. Then 120 × 0.7 = 84. Finally, 84 − 10 = 74 effective armor."
            },


            /* 15 — BARON WAVES */

            {
                category: "MACRO · SIEGE & WAVES",

                question:
                    "Your team has Baron and wants to siege an inhibitor. One side lane is pushing toward the enemy base, but the other two lanes are far from the enemy towers. The enemy has strong wave-clear and can stall a single-lane push. What is the best macro adjustment?",

                answers: [
                    "Group all five players in mid immediately, regardless of the other waves.",

                    "Synchronize the side waves with the mid-lane push so the enemy must answer multiple empowered waves and cannot comfortably defend one position.",

                    "Send one player to farm the jungle while the other four siege.",

                    "Split all five players across the map to force as many isolated fights as possible."
                ],

                correct: 1,

                explanation:
                    "Baron pressure is strongest when multiple waves arrive together. It stretches the enemy's defense and creates more opportunities to take structures."
            }

        ];


        /* =====================================================
           QUIZ STATE
        ===================================================== */

        let currentQuestion = 0;
        let selectedAnswer = null;
        let score = 0;
        let answerConfirmed = false;
        let quizFinished = false;

        let currentAnswers = [];


        /* =====================================================
           SHUFFLE ANSWERS
        ===================================================== */

        function shuffleAnswers(question) {

            const answers = question.answers.map(
                (answer, index) => ({
                    text: answer,
                    correct: index === question.correct
                })
            );

            for (let i = answers.length - 1; i > 0; i--) {

                const j = Math.floor(
                    Math.random() * (i + 1)
                );

                [answers[i], answers[j]] =
                    [answers[j], answers[i]];
            }

            return answers;
        }


        /* =====================================================
           QUESTION ANIMATION
        ===================================================== */

        if (!document.getElementById("forbidden-quiz-animation-style")) {

            const style = document.createElement("style");

            style.id = "forbidden-quiz-animation-style";

            style.textContent = `
                @keyframes forbiddenQuestionDecode {
                    0% {
                        opacity: 0;
                        transform: translateY(7px);
                        filter: blur(3px);
                        text-shadow: -3px 0 rgba(255,0,35,.8);
                    }

                    35% {
                        opacity: .65;
                        transform: translateX(-2px);
                        filter: blur(1px);
                    }

                    55% {
                        text-shadow: 3px 0 rgba(255,0,35,.65);
                    }

                    100% {
                        opacity: 1;
                        transform: translateY(0);
                        filter: blur(0);
                        text-shadow: none;
                    }
                }

                .forbidden-question-decode {
                    animation: forbiddenQuestionDecode .42s steps(2, end);
                }

                .forbidden-answer-option:disabled {
                    cursor: default;
                }

                .forbidden-answer-explanation {
                    margin-top: 20px;
                    padding: 15px 18px;
                    border-left: 2px solid #a51f2d;
                    background: rgba(95, 10, 20, .16);
                    color: #d7c5b5;
                    line-height: 1.6;
                    animation: forbiddenQuestionDecode .35s ease-out;
                }

                .forbidden-answer-explanation strong {
                    display: block;
                    margin-bottom: 6px;
                    color: #c99b65;
                    letter-spacing: 1.5px;
                    font-size: .75rem;
                }

                .forbidden-quiz-result {
                    padding: 45px 20px;
                    text-align: center;
                    animation: forbiddenQuestionDecode .6s ease-out;
                }

                .forbidden-quiz-result h2 {
                    margin: 15px 0;
                    color: #c99b65;
                    letter-spacing: 3px;
                }

                .forbidden-quiz-result .result-score {
                    margin: 25px 0;
                    color: #e2c9a5;
                    font-size: 2.2rem;
                    letter-spacing: 3px;
                }

                .forbidden-quiz-result p {
                    color: #c7b8a8;
                    line-height: 1.7;
                }
            `;

            document.head.appendChild(style);
        }


        /* =====================================================
           UPDATE PROGRESS
        ===================================================== */

        function updateQuizProgress() {

            questionCount.textContent =
                `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${TOTAL_QUESTIONS}`;

            progressFill.style.width =
                `${((currentQuestion + 1) / TOTAL_QUESTIONS) * 100}%`;
        }


        /* =====================================================
           DISPLAY QUESTION
        ===================================================== */

        function displayQuestion() {

            const question = questions[currentQuestion];

            selectedAnswer = null;
            answerConfirmed = false;

            currentAnswers = shuffleAnswers(question);

            updateQuizProgress();

            categoryElement.textContent =
                question.category;

            questionElement.textContent =
                question.question;

            answerList.replaceChildren();

            const oldExplanation = questionPanel.querySelector(
                ".forbidden-answer-explanation"
            );

            oldExplanation?.remove();


            currentAnswers.forEach((answer, index) => {

                const option = document.createElement("button");

                option.type = "button";

                option.className =
                    "forbidden-answer-option";

                option.dataset.answerIndex = index;

                option.setAttribute(
                    "aria-pressed",
                    "false"
                );

                const letter = document.createElement("span");

                letter.className =
                    "forbidden-answer-letter";

                letter.textContent =
                    String.fromCharCode(65 + index);

                const text = document.createElement("span");

                text.textContent = answer.text;

                option.append(letter, text);

                option.addEventListener("click", () => {

                    if (answerConfirmed) return;

                    selectedAnswer = index;

                    answerList.querySelectorAll(
                        ".forbidden-answer-option"
                    ).forEach(button => {

                        button.classList.remove("selected");

                        button.setAttribute(
                            "aria-pressed",
                            "false"
                        );
                    });

                    option.classList.add("selected");

                    option.setAttribute(
                        "aria-pressed",
                        "true"
                    );

                    confirmButton.disabled = false;
                });

                answerList.appendChild(option);
            });


            confirmButton.disabled = true;

            confirmButton.textContent =
                "CONFIRM ANSWER";

            questionPanel.classList.remove(
                "forbidden-question-decode"
            );

            void questionPanel.offsetWidth;

            questionPanel.classList.add(
                "forbidden-question-decode"
            );
        }


        /* =====================================================
           CONFIRM ANSWER
        ===================================================== */

        function confirmCurrentAnswer() {

            if (selectedAnswer === null || answerConfirmed) return;

            answerConfirmed = true;

            const question = questions[currentQuestion];

            const selected = currentAnswers[selectedAnswer];

            const isCorrect = selected.correct;

            if (isCorrect) {
                score++;
            }


            /* DISABLE ALL ANSWERS */

            const options = answerList.querySelectorAll(
                ".forbidden-answer-option"
            );

            options.forEach((option, index) => {

                option.disabled = true;

                if (currentAnswers[index].correct) {
                    option.classList.add("correct");
                }

                if (
                    index === selectedAnswer &&
                    !isCorrect
                ) {
                    option.classList.add("incorrect");
                }
            });


            /* DISPLAY EXPLANATION */

            const explanation = document.createElement("div");

            explanation.className =
                "forbidden-answer-explanation";

            const heading = document.createElement("strong");

            heading.textContent = isCorrect
                ? "CORRECT ANSWER"
                : "INCORRECT · THE CORRECT ANSWER IS HIGHLIGHTED";

            const paragraph = document.createElement("p");

            paragraph.textContent =
                question.explanation;

            explanation.append(heading, paragraph);

            answerList.after(explanation);


            /* UPDATE BUTTON */

            confirmButton.disabled = false;

confirmButton.textContent =
    currentQuestion === TOTAL_QUESTIONS - 1
        ? "FINISH QUIZ"
        : "NEXT QUESTION";

/* SCORE REMAINS HIDDEN */

if (scoreElement) {
    scoreElement.hidden = true;
}
        }



/* =====================================================
   FINAL RESULT
===================================================== */

function showFinalResult() {

    quizFinished = true;

    const passed = score >= PASSING_SCORE;
    confirmButton.style.display = "none";

    questionPanel.hidden = true;

    const footer = document.querySelector(
        ".forbidden-quiz-footer"
    );

    if (footer) {
        footer.hidden = true;
    }

    const result = document.createElement("div");

    result.className =
        "forbidden-quiz-result";

    if (passed) {
        result.classList.add("forbidden-quest-victory");
    } else {
        result.classList.add("forbidden-quest-defeat");
    }

    const kicker = document.createElement("span");

    kicker.className = "reveal-kicker";

    kicker.textContent =
        passed
            ? "CLASSIFIED · ACCESS GRANTED"
            : "CLASSIFIED · ACCESS DENIED";

    const heading = document.createElement("h2");

    heading.textContent =
        passed
            ? "ACCESS GRANTED"
            : "THE ARCHIVE REMAINS SEALED";

    const resultScore = document.createElement("div");

    resultScore.className = "result-score";

    resultScore.textContent =
        `${String(score).padStart(2, "0")} / ${TOTAL_QUESTIONS}`;

    const message = document.createElement("p");

    message.textContent =
        passed
            ? "You have conquered THE FORBIDDEN QUEST. Your reward has been unlocked. You may choose what you want — a picture or a video, and what you'd like to see. Just let me know your choice privately."
            : `You needed ${PASSING_SCORE} correct answers. The challenge remains incomplete. There are no second chances in this archive.`;

    result.append(
        kicker,
        heading,
        resultScore,
        message
    );

    if (passed) {

        const ending = document.createElement("span");

        ending.className = "forbidden-victory-ending";

        ending.textContent = "THE END... FOR NOW.";

        result.appendChild(ending);
    }

    quizScreen.appendChild(result);

    progressFill.style.width = "100%";

    questionCount.textContent =
        "CHALLENGE COMPLETE";

    console.log(
        `Forbidden Quest result: ${score}/${TOTAL_QUESTIONS} — ${passed ? "PASSED" : "FAILED"}`
    );
}


        /* =====================================================
           NEXT QUESTION / FINAL RESULT
        ===================================================== */

        function advanceQuiz() {

            if (!answerConfirmed || quizFinished) return;

            if (currentQuestion === TOTAL_QUESTIONS - 1) {
                showFinalResult();
                return;
            }

            currentQuestion++;

            displayQuestion();
        }


        /* =====================================================
           BUTTON HANDLER
        ===================================================== */

        confirmButton.addEventListener("click", () => {

            if (quizFinished) return;

            if (!answerConfirmed) {
                confirmCurrentAnswer();
            } else {
                advanceQuiz();
            }
        });


        /* =====================================================
           START CHALLENGE
        ===================================================== */

        function startChallenge() {

            currentQuestion = 0;
            selectedAnswer = null;
            score = 0;
            answerConfirmed = false;
            quizFinished = false;

            questionPanel.hidden = false;

            const footer = document.querySelector(
                ".forbidden-quiz-footer"
            );

            if (footer) {
                footer.hidden = false;
            }

            quizScreen.querySelector(
                ".forbidden-quiz-result"
            )?.remove();

            if (scoreElement) {
                scoreElement.hidden = true;
            }

            intro.style.display = "none";
            quizScreen.style.display = "block";
quizScreen.classList.remove("quiz-booting");

void quizScreen.offsetWidth;

quizScreen.classList.add("quiz-booting");

setTimeout(() => {
    quizScreen.classList.remove("quiz-booting");
}, 1100);
            displayQuestion();
        }


        /* =====================================================
           OPEN / CLOSE OVERLAY
        ===================================================== */

        document.body.appendChild(overlay);

        function openForbiddenQuest() {

            overlay.classList.add("active");

            document.body.classList.add(
                "forbidden-quest-open"
            );
        }

        function closeForbiddenQuest() {

            overlay.classList.remove("active");

            document.body.classList.remove(
                "forbidden-quest-open"
            );
        }

        entrance.addEventListener(
            "click",
            openForbiddenQuest
        );

        closeButton.addEventListener(
            "click",
            closeForbiddenQuest
        );

        overlay.addEventListener("click", event => {

            if (event.target === overlay) {
                closeForbiddenQuest();
            }
        });

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                overlay.classList.contains("active")
            ) {
                closeForbiddenQuest();
            }
        });

        beginButton.addEventListener(
            "click",
            startChallenge
        );

        console.log(
            "THE FORBIDDEN QUEST — Quiz initialized."
        );
    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeForbiddenQuest
        );

    } else {

        initializeForbiddenQuest();
    }

})();
/* =========================================================
   MISSION 03 — THE DUO BUILDER
========================================================= */

/* =========================================================
   SAVED DATA
========================================================= */

const duoRoleCards = document.querySelectorAll(
    "#duo-role-selection .duo-role-card"
);

const savedDuoSelections = JSON.parse(
    localStorage.getItem("mission03DuoSelections") || "null"
);

let duoSelections = {
    playerOne: {
        name: savedDuoSelections?.playerOne?.name || "",
        role: savedDuoSelections?.playerOne?.role || null,
        champion: savedDuoSelections?.playerOne?.champion || null,
        skin: savedDuoSelections?.playerOne?.skin ?? null,
        runes: savedDuoSelections?.playerOne?.runes || {},
        summonerSpells: savedDuoSelections?.playerOne?.summonerSpells || []
    },

    playerTwo: {
        name: savedDuoSelections?.playerTwo?.name || "",
        role: savedDuoSelections?.playerTwo?.role || null,
        champion: savedDuoSelections?.playerTwo?.champion || null,
        skin: savedDuoSelections?.playerTwo?.skin ?? null,
        runes: savedDuoSelections?.playerTwo?.runes || {},
        summonerSpells: savedDuoSelections?.playerTwo?.summonerSpells || []
    }
};

function saveDuoSelections() {
    localStorage.setItem(
        "mission03DuoSelections",
        JSON.stringify(duoSelections)
    );
}
/* =========================================================
   MISSION 03 — FORGE PROGRESS
========================================================= */

const mission03ForgeStageKey = "mission03ForgeStage";

function setMission03ForgeStage(stage) {
    localStorage.setItem(mission03ForgeStageKey, stage);
}

function getMission03ForgeStage() {
    return localStorage.getItem(mission03ForgeStageKey) || "intro";
}
let mission03ForgeRestoring = false;
function setDuoDraftStage(stage) {
    localStorage.setItem("mission03DraftStage", stage);
}

async function restoreMission03ForgeProgress() {

    const stage = getMission03ForgeStage();

    if (stage === "intro") return;

    mission03ForgeRestoring = true;

    const introduction = document.getElementById(
        "duo-forge-introduction"
    );

    const configurator = document.getElementById(
        "duo-build-configurator"
    );

    const playerOnePanel = document.getElementById(
        "duo-player-one-build"
    );

    const playerTwoPanel = document.getElementById(
        "duo-player-two-build"
    );

    if (!introduction || !configurator) {
        mission03ForgeRestoring = false;
        return;
    }

    try {

        const forgeLoaded = new Promise(resolve => {
            document.addEventListener(
                "duoForgeLoaded",
                resolve,
                { once: true }
            );
        });

        duoBuildsBegin.click();

        await forgeLoaded;

        if (stage === "playerOneRunes") {

            playerOnePanel.hidden = false;
            playerTwoPanel.hidden = true;

            document.getElementById(
                "duo-player-one-runes-begin"
            ).click();

        } else if (stage === "playerOneSpells") {

            playerOnePanel.hidden = false;
            playerTwoPanel.hidden = true;

            document.getElementById(
                "duo-player-one-spells-begin"
            ).click();

        } else if (stage === "playerTwoRunes") {

            playerOnePanel.hidden = true;
            playerTwoPanel.hidden = false;

            document.getElementById(
                "duo-player-two-runes-begin"
            ).click();

        } else if (stage === "playerTwoSpells") {

            playerOnePanel.hidden = true;
            playerTwoPanel.hidden = false;

            document.getElementById(
                "duo-player-two-spells-begin"
            ).click();

        }

    } finally {

        mission03ForgeRestoring = false;

    }

}

function getDuoDraftStage() {
    const savedStage = localStorage.getItem("mission03DraftStage");

    if (savedStage) return savedStage;

    // Recover progress from older saved drafts that did not have a stage.

    if (!duoSelections.playerOne.name || !duoSelections.playerTwo.name) {
        return "names";
    }

    if (!duoSelections.playerOne.role) {
        return "playerOneRole";
    }

    if (!duoSelections.playerOne.champion) {
        return "playerOneChampion";
    }

    if (duoSelections.playerOne.skin === null) {
        return "playerOneSkin";
    }

    if (!duoSelections.playerTwo.role) {
        return "playerOneReveal";
    }

    if (!duoSelections.playerTwo.champion) {
        return "playerTwoChampion";
    }

    if (duoSelections.playerTwo.skin === null) {
        return "playerTwoSkin";
    }

    return "finalReveal";
}

let duoDraftStage = getDuoDraftStage();

let restoringPlayerOne = false;
let restoringPlayerTwo = false;


/* =========================================================
   MISSION 03 — SUMMONER NAMES
========================================================= */

const duoPlayerOneName = document.getElementById(
    "duo-player-one-name-input"
);

const duoPlayerTwoName = document.getElementById(
    "duo-player-two-name-input"
);

const duoNameContinue = document.getElementById(
    "duo-name-continue"
);

function updateDuoChapterLabels() {

    const playerOneName = duoSelections.playerOne.name;
    const playerTwoName = duoSelections.playerTwo.name;

    if (playerOneName) {

        [
            "duo-player-one-chapter",
            "duo-player-one-champion-chapter",
            "duo-player-one-skin-chapter",
            "duo-player-one-reveal-chapter"
        ].forEach(id => {

            const element = document.getElementById(id);

            if (element) {
                element.textContent =
                    `CHAMPION DRAFT · ${playerOneName}`;
            }

        });

    }

    if (playerTwoName) {

        const element = document.getElementById(
            "duo-player-two-role-chapter"
        );

        if (element) {
            element.textContent =
                `CHAMPION DRAFT · ${playerTwoName}`;
        }

    }

}

duoNameContinue?.addEventListener("click", () => {

    const playerOneName = duoPlayerOneName.value.trim();
    const playerTwoName = duoPlayerTwoName.value.trim();

    if (!playerOneName) {
        duoPlayerOneName.focus();
        return;
    }

    if (!playerTwoName) {
        duoPlayerTwoName.focus();
        return;
    }

    duoSelections.playerOne.name = playerOneName;
    duoSelections.playerTwo.name = playerTwoName;

    saveDuoSelections();
    setDuoDraftStage("playerOneRole");

    updateDuoChapterLabels();

    document.getElementById("duo-name-selection").hidden = true;
    document.getElementById("duo-role-selection").hidden = false;

    scrollToTop();

});


/* =========================================================
   MISSION 03 — RESTORE DUO BUILDER
========================================================= */

function restoreDuoBuilder() {

    const nameScreen = document.getElementById(
        "duo-name-selection"
    );

    const roleScreen = document.getElementById(
        "duo-role-selection"
    );

    if (!nameScreen || !roleScreen) return;

    if (duoPlayerOneName) {
        duoPlayerOneName.value = duoSelections.playerOne.name;
    }

    if (duoPlayerTwoName) {
        duoPlayerTwoName.value = duoSelections.playerTwo.name;
    }

    updateDuoChapterLabels();

    const screens = [
        "duo-name-selection",
        "duo-role-selection",
        "duo-champion-selection",
        "duo-skin-selection",
        "duo-player-one-reveal",
        "duo-player-two-role-selection",
        "duo-player-two-champion-selection",
        "duo-player-two-skin-selection",
        "duo-final-reveal"
    ];

    screens.forEach(id => {

        const screen = document.getElementById(id);

        if (screen) screen.hidden = true;

    });

    // Restore Player One role selection.

    duoRoleCards.forEach(card => {

        card.classList.toggle(
            "selected",
            card.dataset.role === duoSelections.playerOne.role
        );

    });

    if (duoSelections.playerOne.role) {

        document.getElementById("duo-role-continue")
            ?.removeAttribute("hidden");

    }

    // Restore Player Two role selection.

    document.querySelectorAll(
        ".duo-player-two-role-card"
    ).forEach(card => {

        card.classList.toggle(
            "selected",
            card.dataset.role === duoSelections.playerTwo.role
        );

    });

    if (duoSelections.playerTwo.role) {

        document.getElementById("duo-player-two-role-continue")
            ?.removeAttribute("hidden");

    }

    const stage = duoDraftStage;

    if (stage === "names") {

        nameScreen.hidden = false;

    } else if (stage === "playerOneRole") {

        roleScreen.hidden = false;

    } else if (stage === "playerOneChampion") {

        document.getElementById("duo-champion-selection").hidden = false;

    } else if (stage === "playerOneSkin") {

        document.getElementById("duo-skin-selection").hidden = false;

    } else if (stage === "playerOneReveal") {

        document.getElementById("duo-player-one-reveal").hidden = false;

    } else if (stage === "playerTwoRole") {

        document.getElementById("duo-player-two-role-selection").hidden = false;

    } else if (stage === "playerTwoChampion") {

        document.getElementById(
            "duo-player-two-champion-selection"
        ).hidden = false;

    } else if (stage === "playerTwoSkin") {

        document.getElementById(
            "duo-player-two-skin-selection"
        ).hidden = false;

    } else if (
        stage === "finalReveal" ||
        stage === "complete"
    ) {

        document.getElementById("duo-player-two-skin-selection").hidden = false;

    }

}

restoreDuoBuilder();


/* =========================================================
   PLAYER ONE — ROLE SELECTION
========================================================= */

duoRoleCards.forEach(card => {

    card.addEventListener("click", () => {

        const selectedRole = card.dataset.role;

        duoSelections.playerOne.role = selectedRole;

        duoRoleCards.forEach(roleCard => {
            roleCard.classList.remove("selected");
        });

        card.classList.add("selected");

        document.getElementById("duo-role-continue")
            ?.removeAttribute("hidden");

        saveDuoSelections();
        setDuoDraftStage("playerOneRole");

        console.log("Player One role selected:", selectedRole);

    });

});


/* PLAYER ONE — OPEN CHAMPION SELECT */

const duoRoleContinue = document.getElementById(
    "duo-role-continue"
);

duoRoleContinue?.addEventListener("click", () => {

    if (!duoSelections.playerOne.role) return;

    document.getElementById("duo-role-selection").hidden = true;
    document.getElementById("duo-champion-selection").hidden = false;

    setDuoDraftStage("playerOneChampion");

    scrollToTop();

});


/* =========================================================
   MISSION 03 — OBJECTIVE NAVIGATION
========================================================= */

document.addEventListener("click", event => {

    const objective = event.target.closest(
        "[data-mission-03-open]"
    );

    if (!objective) return;
    if (objective.classList.contains("locked")) return;

    const objectiveNumber = objective.getAttribute(
        "data-mission-03-open"
    );

    const targetScreen = document.getElementById(
        `mission-03-story-${objectiveNumber}`
    );

    const objectivesScreen = document.getElementById(
        "mission-03-objectives-screen"
    );

    if (!targetScreen || !objectivesScreen) {
        console.error("Mission 03 objective screen not found.");
        return;
    }

    document.querySelectorAll(
        "#page-mission-03 .mission-screen"
    ).forEach(screen => {
        screen.classList.remove("active");
    });

    targetScreen.classList.add("active");

if (objectiveNumber === "2") {
    restoreMission03ForgeProgress();
}

scrollToTop();

});


/* =========================================================
   MISSION 03 — RESTORE OBJECTIVE PROGRESS
========================================================= */

function updateMission03Progress() {

    const progressValue = Number(
        localStorage.getItem("mission03ObjectiveProgress") || 0
    );

    const progressElement = document.getElementById(
        "mission-03-progress"
    );

    if (progressElement) {
        progressElement.textContent =
            `${progressValue} / 3 COMPLETED`;
    }

    const objectiveOne = document.querySelector(
        '[data-mission-03-open="1"]'
    );

    const objectiveTwo = document.querySelector(
        '[data-mission-03-open="2"]'
    );

    const objectiveThree = document.querySelector(
        '[data-mission-03-open="3"]'
    );

    if (progressValue >= 1 && objectiveOne) {

        objectiveOne.classList.remove("locked");
        objectiveOne.classList.add("completed");

        const status = objectiveOne.querySelector(".stage-status");

        if (status) status.textContent = "COMPLETED";

    }

    if (objectiveTwo) {

        if (progressValue >= 1) {

            objectiveTwo.classList.remove("locked");

            const status = objectiveTwo.querySelector(".stage-status");

            if (status) {
                status.textContent =
                    progressValue >= 2 ? "COMPLETED" : "AVAILABLE";
            }

            if (progressValue >= 2) {
                objectiveTwo.classList.add("completed");
            }

        }

    }

    if (objectiveThree) {

        if (progressValue >= 2) {

            objectiveThree.classList.remove("locked");

            const status = objectiveThree.querySelector(".stage-status");

            if (status) {
                status.textContent =
                    progressValue >= 3 ? "COMPLETED" : "AVAILABLE";
            }

            if (progressValue >= 3) {
                objectiveThree.classList.add("completed");
            }

        }

    }

}

updateMission03Progress();


/* =========================================================
   MISSION 03 — CHAMPION DATABASE
========================================================= */

async function loadDuoChampions() {

    const grid = document.getElementById(
        "duo-champion-grid"
    );

    if (!grid) return;

    try {

        const versionsResponse = await fetch(
            "https://ddragon.leagueoflegends.com/api/versions.json"
        );

        const versions = await versionsResponse.json();
        const latestVersion = versions[0];

        const championResponse = await fetch(
            `https://ddragon.leagueoflegends.com/cdn/${latestVersion}/data/en_US/champion.json`
        );

        const championData = await championResponse.json();
        const champions = Object.values(championData.data);

        const roleMap = {
            top: ["Fighter", "Tank"],
            jungle: ["Fighter", "Tank", "Assassin"],
            middle: ["Mage", "Assassin"],
            bottom: ["Marksman"],
            support: ["Support"]
        };

        grid.innerHTML = "";

        champions.forEach(champion => {

            const card = document.createElement("button");

            card.className = "duo-champion-card";
            card.dataset.champion = champion.id;

            const championRoles = Object.keys(roleMap).filter(role =>
                champion.tags.some(tag =>
                    roleMap[role].includes(tag)
                )
            );

            card.dataset.roles = championRoles.join(" ");

            card.innerHTML = `
                <img
                    src="https://ddragon.leagueoflegends.com/cdn/${latestVersion}/img/champion/${champion.image.full}"
                    alt="${champion.name}"
                >
                <span>${champion.name}</span>
            `;

            grid.appendChild(card);


            /* SELECT PLAYER ONE CHAMPION */

            card.addEventListener("click", async () => {

                const isSameChampion =
                    duoSelections.playerOne.champion === champion.id;

                if (!isSameChampion && !restoringPlayerOne) {

                    duoSelections.playerOne.skin = null;

                    document.getElementById("duo-skin-continue")
                        ?.setAttribute("hidden", "");

                }

                duoSelections.playerOne.champion = champion.id;

                if (!restoringPlayerOne) {

                    saveDuoSelections();
                    setDuoDraftStage("playerOneSkin");

                    duoDraftStage = "playerOneSkin";

                }

                const championScreen = document.getElementById(
                    "duo-champion-selection"
                );

                const skinScreen = document.getElementById(
                    "duo-skin-selection"
                );

                const skinGrid = document.getElementById(
                    "duo-skin-grid"
                );

                const skinContinue = document.getElementById(
                    "duo-skin-continue"
                );

                championScreen.hidden = true;
                skinScreen.hidden = false;

                skinGrid.innerHTML = `
                    <p class="duo-champion-loading">
                        Loading ${champion.name}'s skins...
                    </p>
                `;

                if (!restoringPlayerOne) {
                    scrollToTop();
                }

                try {

                    const response = await fetch(
                        `https://ddragon.leagueoflegends.com/cdn/${latestVersion}/data/en_US/champion/${champion.id}.json`
                    );

                    const details = await response.json();

                    const skins = details.data[champion.id].skins.filter(
                        skin => !skin.parentSkin
                    );

                    skinGrid.innerHTML = "";

                    skins.forEach(skin => {

                        const skinCard = document.createElement("button");

                        skinCard.className = "duo-skin-card";
                        skinCard.dataset.skin = skin.num;

                        const skinName = skin.name === "default"
                            ? "Original"
                            : skin.name;

                        skinCard.innerHTML = `
                            <img
                                src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champion.id}_${skin.num}.jpg"
                                alt="${skinName}"
                            >
                            <span>${skinName}</span>
                        `;

                        skinGrid.appendChild(skinCard);


                        /* RESTORE SAVED PLAYER ONE SKIN */

                        if (
                            duoSelections.playerOne.skin !== null &&
                            Number(duoSelections.playerOne.skin) ===
                                Number(skin.num)
                        ) {

                            skinCard.classList.add("selected");

                            skinContinue?.removeAttribute("hidden");

                        }


                        /* SELECT PLAYER ONE SKIN */

                        skinCard.addEventListener("click", () => {

                            duoSelections.playerOne.skin =
                                Number(skin.num);

                            skinGrid.querySelectorAll(
                                ".duo-skin-card"
                            ).forEach(existingCard => {
                                existingCard.classList.remove("selected");
                            });

                            skinCard.classList.add("selected");

                            skinContinue?.removeAttribute("hidden");

                            saveDuoSelections();
                            setDuoDraftStage("playerOneSkin");

                            duoDraftStage = "playerOneSkin";

                            console.log(
                                "Player One skin saved:",
                                skin.name,
                                skin.num
                            );

                        });

                    });


                    // Rebuild the Player One reveal if that was the saved stage.

                    if (duoDraftStage === "playerOneReveal") {

                        if (duoSelections.playerOne.skin !== null) {
                            skinContinue?.click();
                        }

                    }

                } catch (error) {

                    console.error(
                        "Could not load champion skins:",
                        error
                    );

                    skinGrid.innerHTML = `
                        <p class="duo-champion-loading">
                            Could not load skins. Please try again.
                        </p>
                    `;

                } finally {

                    restoringPlayerOne = false;

                }

            });

        });


        /* RESTORE SAVED PLAYER ONE CHAMPION */

        if (
            duoSelections.playerOne.champion &&
            ["playerOneSkin", "playerOneReveal"].includes(duoDraftStage)
        ) {

            const savedChampionCard = grid.querySelector(
                `[data-champion="${duoSelections.playerOne.champion}"]`
            );

            if (savedChampionCard) {

                restoringPlayerOne = true;
                savedChampionCard.click();

            }

        }


        /* CHAMPION ROLE FILTERING */

        const roleButtons = document.querySelectorAll(
            "#duo-champion-selection .duo-champion-role"
        );

        const searchInput = document.getElementById(
            "duo-champion-search"
        );

        let selectedRole = "all";

        function filterChampions() {

            const searchTerm = searchInput
                ? searchInput.value.toLowerCase()
                : "";

            grid.querySelectorAll(
                ".duo-champion-card"
            ).forEach(card => {

                const championName =
                    card.textContent.toLowerCase();

                const championRoles =
                    card.dataset.roles.split(" ");

                const matchesRole =
                    selectedRole === "all" ||
                    championRoles.includes(selectedRole);

                const matchesSearch =
                    championName.includes(searchTerm);

                card.hidden = !(matchesRole && matchesSearch);

            });

        }


        /* ROLE BUTTONS */

        roleButtons.forEach(button => {

            button.addEventListener("click", () => {

                selectedRole = button.dataset.filter;

                roleButtons.forEach(roleButton => {
                    roleButton.classList.remove("active");
                });

                button.classList.add("active");

                filterChampions();

            });

        });


        /* SEARCH */

        searchInput?.addEventListener(
            "input",
            filterChampions
        );

    } catch (error) {

        console.error(
            "Could not load champion database:",
            error
        );

        grid.innerHTML = `
            <p class="duo-champion-loading">
                The champions could not be summoned. Please try again.
            </p>
        `;

    }

}


/* =========================================================
   MISSION 03 — PLAYER TWO CHAMPION DATABASE
========================================================= */

async function loadDuoPlayerTwoChampions() {

    const grid = document.getElementById(
        "duo-player-two-champion-grid"
    );

    if (!grid) return;

    try {

        const versionsResponse = await fetch(
            "https://ddragon.leagueoflegends.com/api/versions.json"
        );

        const versions = await versionsResponse.json();
        const latestVersion = versions[0];

        const championResponse = await fetch(
            `https://ddragon.leagueoflegends.com/cdn/${latestVersion}/data/en_US/champion.json`
        );

        const championData = await championResponse.json();
        const champions = Object.values(championData.data);

        const roleMap = {
            top: ["Fighter", "Tank"],
            jungle: ["Fighter", "Tank", "Assassin"],
            middle: ["Mage", "Assassin"],
            bottom: ["Marksman"],
            support: ["Support"]
        };

        grid.innerHTML = "";

        champions.forEach(champion => {

            const card = document.createElement("button");

            card.className = "duo-champion-card";
            card.dataset.champion = champion.id;

            const championRoles = Object.keys(roleMap).filter(role =>
                champion.tags.some(tag =>
                    roleMap[role].includes(tag)
                )
            );

            card.dataset.roles = championRoles.join(" ");

            card.innerHTML = `
                <img
                    src="https://ddragon.leagueoflegends.com/cdn/${latestVersion}/img/champion/${champion.image.full}"
                    alt="${champion.name}"
                >
                <span>${champion.name}</span>
            `;

            grid.appendChild(card);


            /* SELECT PLAYER TWO CHAMPION */

            card.addEventListener("click", async () => {

                const isSameChampion =
                    duoSelections.playerTwo.champion === champion.id;

                if (!isSameChampion && !restoringPlayerTwo) {

                    duoSelections.playerTwo.skin = null;

                    document.getElementById(
                        "duo-player-two-skin-continue"
                    )?.setAttribute("hidden", "");

                }

                duoSelections.playerTwo.champion = champion.id;

                if (!restoringPlayerTwo) {

                    saveDuoSelections();
                    setDuoDraftStage("playerTwoSkin");

                    duoDraftStage = "playerTwoSkin";

                }

                const championScreen = document.getElementById(
                    "duo-player-two-champion-selection"
                );

                const skinScreen = document.getElementById(
                    "duo-player-two-skin-selection"
                );

                const skinGrid = document.getElementById(
                    "duo-player-two-skin-grid"
                );

                const skinContinue = document.getElementById(
                    "duo-player-two-skin-continue"
                );

                championScreen.hidden = true;
                skinScreen.hidden = false;

                skinGrid.innerHTML = `
                    <p class="duo-champion-loading">
                        Loading ${champion.name}'s skins...
                    </p>
                `;

                if (!restoringPlayerTwo) {
                    scrollToTop();
                }

                try {

                    const response = await fetch(
                        `https://ddragon.leagueoflegends.com/cdn/${latestVersion}/data/en_US/champion/${champion.id}.json`
                    );

                    const details = await response.json();

                    const skins = details.data[champion.id].skins.filter(
                        skin => !skin.parentSkin
                    );

                    skinGrid.innerHTML = "";

                    skins.forEach(skin => {

                        const skinCard = document.createElement("button");

                        skinCard.className = "duo-skin-card";
                        skinCard.dataset.skin = skin.num;

                        const skinName = skin.name === "default"
                            ? "Original"
                            : skin.name;

                        skinCard.innerHTML = `
                            <img
                                src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${champion.id}_${skin.num}.jpg"
                                alt="${skinName}"
                            >
                            <span>${skinName}</span>
                        `;

                        skinGrid.appendChild(skinCard);


                        /* RESTORE SAVED PLAYER TWO SKIN */

                        if (
                            duoSelections.playerTwo.skin !== null &&
                            Number(duoSelections.playerTwo.skin) ===
                                Number(skin.num)
                        ) {

                            skinCard.classList.add("selected");

                            skinContinue?.removeAttribute("hidden");

                        }


                        /* SELECT PLAYER TWO SKIN */

                        skinCard.addEventListener("click", () => {

                            duoSelections.playerTwo.skin =
                                Number(skin.num);

                            skinGrid.querySelectorAll(
                                ".duo-skin-card"
                            ).forEach(existingCard => {
                                existingCard.classList.remove("selected");
                            });

                            skinCard.classList.add("selected");

                            skinContinue?.removeAttribute("hidden");

                            saveDuoSelections();
                            setDuoDraftStage("playerTwoSkin");

                            duoDraftStage = "playerTwoSkin";

                            console.log(
                                "Player Two skin selected:",
                                skin.name
                            );

                        });

                    });


                    // Rebuild the final reveal if that was the saved stage.

                    if (
                        duoDraftStage === "finalReveal" ||
                        duoDraftStage === "complete"
                    ) {

                        if (duoSelections.playerTwo.skin !== null) {
                            skinContinue?.click();
                        }

                    }

                } catch (error) {

                    console.error(
                        "Could not load Player Two champion skins:",
                        error
                    );

                    skinGrid.innerHTML = `
                        <p class="duo-champion-loading">
                            Could not load skins. Please try again.
                        </p>
                    `;

                } finally {

                    restoringPlayerTwo = false;

                }

            });

        });


        /* RESTORE SAVED PLAYER TWO CHAMPION */

        if (
            duoSelections.playerTwo.champion &&
            ["playerTwoSkin", "finalReveal", "complete"].includes(duoDraftStage)
        ) {

            const savedChampionCard = grid.querySelector(
                `[data-champion="${duoSelections.playerTwo.champion}"]`
            );

            if (savedChampionCard) {

                restoringPlayerTwo = true;
                savedChampionCard.click();

            }

        }


        /* PLAYER TWO — CHAMPION FILTERING */

        const roleButtons = document.querySelectorAll(
            ".duo-player-two-champion-role"
        );

        const searchInput = document.getElementById(
            "duo-player-two-champion-search"
        );

        let selectedRole = "all";

        function filterChampions() {

            const searchTerm = searchInput
                ? searchInput.value.toLowerCase()
                : "";

            grid.querySelectorAll(
                ".duo-champion-card"
            ).forEach(card => {

                const championName =
                    card.textContent.toLowerCase();

                const championRoles =
                    card.dataset.roles.split(" ");

                const matchesRole =
                    selectedRole === "all" ||
                    championRoles.includes(selectedRole);

                const matchesSearch =
                    championName.includes(searchTerm);

                card.hidden = !(matchesRole && matchesSearch);

            });

        }

        roleButtons.forEach(button => {

            button.addEventListener("click", () => {

                selectedRole = button.dataset.filter;

                roleButtons.forEach(roleButton => {
                    roleButton.classList.remove("active");
                });

                button.classList.add("active");

                filterChampions();

            });

        });

        searchInput?.addEventListener(
            "input",
            filterChampions
        );

    } catch (error) {

        console.error(
            "Could not load Player Two champion database:",
            error
        );

        grid.innerHTML = `
            <p class="duo-champion-loading">
                The champions could not be summoned. Please try again.
            </p>
        `;

    }

}


/* =========================================================
   MISSION 03 — FINAL DUO REVEAL
========================================================= */

const duoPlayerTwoSkinContinue = document.getElementById(
    "duo-player-two-skin-continue"
);

duoPlayerTwoSkinContinue?.addEventListener("click", async () => {

    const playerOne = duoSelections.playerOne;
    const playerTwo = duoSelections.playerTwo;

    if (
        !playerOne.champion ||
        playerOne.skin === null ||
        !playerTwo.champion ||
        playerTwo.skin === null
    ) return;

    try {

        const versionsResponse = await fetch(
            "https://ddragon.leagueoflegends.com/api/versions.json"
        );

        const versions = await versionsResponse.json();
        const latestVersion = versions[0];

        async function getPlayerDetails(selection) {

            const response = await fetch(
                `https://ddragon.leagueoflegends.com/cdn/${latestVersion}/data/en_US/champion/${selection.champion}.json`
            );

            const details = await response.json();
            const champion = details.data[selection.champion];

            const skin = champion.skins.find(
                skin => skin.num === Number(selection.skin)
            );

            return {
                champion: champion.name,

                skin: skin?.name === "default"
                    ? "Original"
                    : skin?.name || "Selected Skin",

                splash:
                    `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${selection.champion}_${selection.skin}.jpg`
            };

        }

        const [one, two] = await Promise.all([
            getPlayerDetails(playerOne),
            getPlayerDetails(playerTwo)
        ]);


        /* PLAYER ONE */

        document.getElementById(
            "duo-final-player-one-label"
        ).textContent = `${playerOne.name} · PLAYER ONE`;

        document.getElementById(
            "duo-final-player-one-name"
        ).textContent = playerOne.name;

        document.getElementById(
            "duo-final-player-one-champion"
        ).textContent = one.champion;

        document.getElementById(
            "duo-final-player-one-skin"
        ).textContent = one.skin;

        document.getElementById(
            "duo-final-player-one-role"
        ).textContent = playerOne.role.toUpperCase();

        document.getElementById(
            "duo-final-player-one-splash"
        ).innerHTML = `
            <img src="${one.splash}" alt="${one.champion}">
        `;


        /* PLAYER TWO */

        document.getElementById(
            "duo-final-player-two-label"
        ).textContent = `${playerTwo.name} · PLAYER TWO`;

        document.getElementById(
            "duo-final-player-two-name"
        ).textContent = playerTwo.name;

        document.getElementById(
            "duo-final-player-two-champion"
        ).textContent = two.champion;

        document.getElementById(
            "duo-final-player-two-skin"
        ).textContent = two.skin;

        document.getElementById(
            "duo-final-player-two-role"
        ).textContent = playerTwo.role.toUpperCase();

        document.getElementById(
            "duo-final-player-two-splash"
        ).innerHTML = `
            <img src="${two.splash}" alt="${two.champion}">
        `;


        /* OPEN FINAL REVEAL */

        document.getElementById(
            "duo-player-two-skin-selection"
        ).hidden = true;

        document.getElementById(
            "duo-final-reveal"
        ).hidden = false;

        setDuoDraftStage("finalReveal");
        duoDraftStage = "finalReveal";

        scrollToTop();

    } catch (error) {

        console.error(
            "Could not display final duo reveal:",
            error
        );

    }

});


/* LOAD BOTH CHAMPION DATABASES */

loadDuoChampions();
loadDuoPlayerTwoChampions();


/* =========================================================
   MISSION 03 — PLAYER TWO ROLE SELECTION
========================================================= */

const duoPlayerTwoRoleCards = document.querySelectorAll(
    ".duo-player-two-role-card"
);

duoPlayerTwoRoleCards.forEach(card => {

    card.addEventListener("click", () => {

        const selectedRole = card.dataset.role;

        duoSelections.playerTwo.role = selectedRole;

        duoPlayerTwoRoleCards.forEach(roleCard => {
            roleCard.classList.remove("selected");
        });

        card.classList.add("selected");

        document.getElementById(
            "duo-player-two-role-continue"
        )?.removeAttribute("hidden");

        saveDuoSelections();
        setDuoDraftStage("playerTwoRole");

        duoDraftStage = "playerTwoRole";

    });

});


/* PLAYER TWO — CONTINUE TO CHAMPION SELECT */

const duoPlayerTwoRoleContinue = document.getElementById(
    "duo-player-two-role-continue"
);

duoPlayerTwoRoleContinue?.addEventListener("click", () => {

    if (!duoSelections.playerTwo.role) return;

    document.getElementById(
        "duo-player-two-role-selection"
    ).hidden = true;

    document.getElementById(
        "duo-player-two-champion-selection"
    ).hidden = false;

    setDuoDraftStage("playerTwoChampion");
    duoDraftStage = "playerTwoChampion";

    scrollToTop();

});


/* =========================================================
   PLAYER ONE — CONFIRM CHAMPION
========================================================= */

const duoSkinContinue = document.getElementById(
    "duo-skin-continue"
);

duoSkinContinue?.addEventListener("click", async () => {

    const selection = duoSelections.playerOne;

    if (!selection.champion || selection.skin === null) return;

    const revealScreen = document.getElementById(
        "duo-player-one-reveal"
    );

    const skinScreen = document.getElementById(
        "duo-skin-selection"
    );

    const championName = document.getElementById(
        "duo-player-one-name"
    );

    const skinNameElement = document.getElementById(
        "duo-player-one-skin"
    );

    const splashContainer = document.getElementById(
        "duo-player-one-splash"
    );

    try {

        const versionsResponse = await fetch(
            "https://ddragon.leagueoflegends.com/api/versions.json"
        );

        const versions = await versionsResponse.json();
        const latestVersion = versions[0];

        const response = await fetch(
            `https://ddragon.leagueoflegends.com/cdn/${latestVersion}/data/en_US/champion/${selection.champion}.json`
        );

        const details = await response.json();
        const champion = details.data[selection.champion];

        const skin = champion.skins.find(
            skin => skin.num === Number(selection.skin)
        );

        championName.textContent = champion.name;

        skinNameElement.textContent =
            skin?.name === "default"
                ? "Original"
                : skin?.name || "Selected Skin";

        splashContainer.innerHTML = `
            <img
                src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${selection.champion}_${selection.skin}.jpg"
                alt="${champion.name}"
            >
        `;

        skinScreen.hidden = true;
        revealScreen.hidden = false;

        setDuoDraftStage("playerOneReveal");
        duoDraftStage = "playerOneReveal";

        scrollToTop();

    } catch (error) {

        console.error(
            "Could not display champion reveal:",
            error
        );

    }

});


/* PLAYER ONE — CONTINUE TO PLAYER TWO */

const duoPlayerOneContinue = document.getElementById(
    "duo-player-one-continue"
);

duoPlayerOneContinue?.addEventListener("click", () => {

    document.getElementById(
        "duo-player-one-reveal"
    ).hidden = true;

    document.getElementById(
        "duo-player-two-role-selection"
    ).hidden = false;

    setDuoDraftStage("playerTwoRole");
    duoDraftStage = "playerTwoRole";

    scrollToTop();

});


/* =========================================================
   MISSION 03 — COMPLETE OBJECTIVE 01
========================================================= */

const duoFinalContinue = document.getElementById(
    "duo-final-continue"
);

duoFinalContinue?.addEventListener("click", () => {

    const objectiveOne = document.getElementById(
        "mission-03-story-1"
    );

    const objectiveTwo = document.getElementById(
        "mission-03-story-2"
    );

    if (!objectiveOne || !objectiveTwo) {

        console.error(
            "Mission 03 objective screens could not be found."
        );

        return;

    }

    const previousProgress = Number(
        localStorage.getItem("mission03ObjectiveProgress") || 0
    );

    const newProgress = Math.max(previousProgress, 1);

    localStorage.setItem(
        "mission03ObjectiveProgress",
        String(newProgress)
    );

    setDuoDraftStage("complete");
    duoDraftStage = "complete";

    updateMission03Progress();

    objectiveOne.classList.remove("active");
    objectiveTwo.classList.add("active");

    scrollToTop();

});


/* =========================================================
   MISSION 03 — BEGIN THE FORGE
========================================================= */

const duoBuildsBegin = document.getElementById(
    "duo-builds-begin"
);

duoBuildsBegin?.addEventListener("click", async () => {
if (!mission03ForgeRestoring) {
    setMission03ForgeStage("playerOneRunes");
}
    setMission03ForgeStage("playerOneRunes");

    const objectiveTwo = document.getElementById(
        "mission-03-story-2"
    );

    const introduction = objectiveTwo.querySelector(
        ".mission-story-panel"
    );

    const configurator = document.getElementById(
        "duo-build-configurator"
    );

    if (!introduction || !configurator) return;

    const playerTwoPanel = document.getElementById(
        "duo-player-two-build"
    );

    if (playerTwoPanel) {
        playerTwoPanel.hidden = true;
    }

    const players = [
        {
            selection: duoSelections.playerOne,
            targetName: "duo-build-player-one-name",
            targetChampion: "duo-build-player-one-champion"
        },
        {
            selection: duoSelections.playerTwo,
            targetName: "duo-build-player-two-name",
            targetChampion: "duo-build-player-two-champion"
        }
    ];

    try {

        const versionsResponse = await fetch(
            "https://ddragon.leagueoflegends.com/api/versions.json"
        );

        const versions = await versionsResponse.json();
        const latestVersion = versions[0];

        for (const player of players) {

            const selection = player.selection;

            if (!selection.champion || selection.skin === null) {

                console.error(
                    "A champion selection is missing."
                );

                return;

            }

            const response = await fetch(
                `https://ddragon.leagueoflegends.com/cdn/${latestVersion}/data/en_US/champion/${selection.champion}.json`
            );

            const details = await response.json();
            const champion = details.data[selection.champion];

            const skin = champion.skins.find(
                skin => skin.num === Number(selection.skin)
            );

            const targetName = document.getElementById(
                player.targetName
            );

            const targetChampion = document.getElementById(
                player.targetChampion
            );

            targetName.textContent =
                selection.name || "Summoner";

            targetChampion.replaceChildren();


            /* CHAMPION CARD */

            const card = document.createElement("div");
            card.classList.add("duo-forge-champion-card");

            const artwork = document.createElement("div");
            artwork.classList.add("duo-forge-champion-artwork");

            const splash = document.createElement("img");

            splash.src =
                `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${selection.champion}_${selection.skin}.jpg`;

            splash.alt = `${champion.name} splash art`;

            artwork.appendChild(splash);

            const information = document.createElement("div");

            information.classList.add(
                "duo-forge-champion-information"
            );

            const label = document.createElement("span");

            label.classList.add("forge-card-label");
            label.textContent = "SELECTED CHAMPION";

            const championName = document.createElement("h5");
            championName.textContent = champion.name;

            const championTitle = document.createElement("p");

            championTitle.classList.add("forge-champion-title");
            championTitle.textContent = champion.title;

            const divider = document.createElement("div");
            divider.classList.add("forge-card-divider");

            const skinDetail = document.createElement("p");
            skinDetail.innerHTML = "<span>SKIN</span>";

            const skinName = document.createElement("strong");

            skinName.textContent =
                skin?.name === "default"
                    ? "Original"
                    : skin?.name || "Selected Skin";

            skinDetail.appendChild(skinName);

            const roleDetail = document.createElement("p");
            roleDetail.innerHTML = "<span>POSITION</span>";

            const roleName = document.createElement("strong");

            roleName.textContent =
                selection.role?.toUpperCase() || "NOT SELECTED";

            roleDetail.appendChild(roleName);

            information.append(
                label,
                championName,
                championTitle,
                divider,
                skinDetail,
                roleDetail
            );

            card.append(artwork, information);

            targetChampion.appendChild(card);

        }

        
        introduction.hidden = true;
configurator.hidden = false;

scrollToTop();

document.dispatchEvent(
    new Event("duoForgeLoaded")
);
    } catch (error) {

        console.error(
            "Could not load duo champions into the Forge:",
            error
        );

    }

});


/* =========================================================
   MISSION 03 — PLAYER ONE RUNE PATHS
========================================================= */

const playerOneRunesBegin = document.getElementById(
    "duo-player-one-runes-begin"
);


playerOneRunesBegin?.addEventListener("click", async () => {

    if (!mission03ForgeRestoring) {
        setMission03ForgeStage("playerOneRunes");
    }

    const selectionArea = document.getElementById(
        "duo-player-one-rune-selection"
    );

    if (!selectionArea) return;

    try {

        const versionsResponse = await fetch(
            "https://ddragon.leagueoflegends.com/api/versions.json"
        );

        const versions = await versionsResponse.json();
        window.duoLatestVersion = versions[0];

        const runesResponse = await fetch(
            `https://ddragon.leagueoflegends.com/cdn/${window.duoLatestVersion}/data/en_US/runesReforged.json`
        );

        window.duoRunePathsCache = await runesResponse.json();

        const runePaths = window.duoRunePathsCache;

        selectionArea.replaceChildren();

        const heading = document.createElement("h6");
        heading.textContent = "Choose Your Primary Path";

        selectionArea.appendChild(heading);
const runePathRow = document.createElement("div");
runePathRow.classList.add("duo-rune-path-row");
        runePaths.forEach(path => {

            const button = document.createElement("button");
            button.type = "button";
            button.classList.add("duo-rune-path-card");

            const icon = document.createElement("img");
            icon.src =
    `https://ddragon.leagueoflegends.com/cdn/img/${path.icon}`;
            icon.alt = path.name;

            const name = document.createElement("span");
            name.textContent = path.name;

            button.append(icon, name);

            if (
                Number(duoSelections.playerOne.runes?.primaryPath) ===
                Number(path.id)
            ) {
                button.classList.add("selected");
            }

            button.addEventListener("click", () => {

                duoSelections.playerOne.runes = {
                    primaryPath: path.id,
                    primaryPathName: path.name,
                    keystone: null
                };

                saveDuoSelections();

                selectionArea.querySelectorAll(
                    ".duo-rune-path-card"
                ).forEach(card => {
                    card.classList.remove("selected");
                });

                button.classList.add("selected");

                showPlayerOneKeystones(path);

            });

            runePathRow.appendChild(button);

        });
    selectionArea.appendChild(runePathRow);
        selectionArea.hidden = false;
        playerOneRunesBegin.hidden = true;

        const savedPath = runePaths.find(path =>
            Number(path.id) ===
            Number(duoSelections.playerOne.runes?.primaryPath)
        );

        if (savedPath) {
            showPlayerOneKeystones(savedPath);
        }

    } catch (error) {

        console.error(
            "Could not load Player One rune paths:",
            error
        );

    }

});

duoBuildsBegin?.addEventListener("click", async () => {

    const objectiveTwo = document.getElementById(
        "mission-03-story-2"
    );

    const introduction = document.getElementById(
        "duo-forge-introduction"
    );

    const configurator = document.getElementById(
        "duo-build-configurator"
    );

    if (!introduction || !configurator) return;

    const playerOnePanel = document.getElementById(
        "duo-player-one-build"
    );

    const playerTwoPanel = document.getElementById(
        "duo-player-two-build"
    );

    if (playerOnePanel) playerOnePanel.hidden = false;
    if (playerTwoPanel) playerTwoPanel.hidden = true;

    const players = [
        {
            selection: duoSelections.playerOne,
            targetName: "duo-build-player-one-name",
            targetChampion: "duo-build-player-one-champion"
        },
        {
            selection: duoSelections.playerTwo,
            targetName: "duo-build-player-two-name",
            targetChampion: "duo-build-player-two-champion"
        }
    ];

    try {

        const versionsResponse = await fetch(
            "https://ddragon.leagueoflegends.com/api/versions.json"
        );

        const versions = await versionsResponse.json();
        const latestVersion = versions[0];

        for (const player of players) {

            const selection = player.selection;

            if (!selection.champion || selection.skin === null) {
                console.error("A champion selection is missing.");
                return;
            }

            const response = await fetch(
                `https://ddragon.leagueoflegends.com/cdn/${latestVersion}/data/en_US/champion/${selection.champion}.json`
            );

            const details = await response.json();
            const champion = details.data[selection.champion];

            const skin = champion.skins.find(
                skin => skin.num === Number(selection.skin)
            );

            const targetName = document.getElementById(
                player.targetName
            );

            const targetChampion = document.getElementById(
                player.targetChampion
            );

            targetName.textContent = selection.name || "Summoner";
            targetChampion.replaceChildren();

            /* CHAMPION CARD */

            const card = document.createElement("div");
            card.classList.add("duo-forge-champion-card");

            const artwork = document.createElement("div");
            artwork.classList.add("duo-forge-champion-artwork");

            const splash = document.createElement("img");

            splash.src =
                `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${selection.champion}_${selection.skin}.jpg`;

            splash.alt = `${champion.name} splash art`;

            artwork.appendChild(splash);

            const information = document.createElement("div");

            information.classList.add(
                "duo-forge-champion-information"
            );

            const label = document.createElement("span");

            label.classList.add("forge-card-label");
            label.textContent = "SELECTED CHAMPION";

            const championName = document.createElement("h5");
            championName.textContent = champion.name;

            const championTitle = document.createElement("p");

            championTitle.classList.add("forge-champion-title");
            championTitle.textContent = champion.title;

            const divider = document.createElement("div");
            divider.classList.add("forge-card-divider");

            const skinDetail = document.createElement("p");
            skinDetail.innerHTML = "<span>SKIN</span>";

            const skinName = document.createElement("strong");

            skinName.textContent =
                skin?.name === "default"
                    ? "Original"
                    : skin?.name || "Selected Skin";

            skinDetail.appendChild(skinName);

            const roleDetail = document.createElement("p");
            roleDetail.innerHTML = "<span>POSITION</span>";

            const roleName = document.createElement("strong");

            roleName.textContent =
                selection.role?.toUpperCase() || "NOT SELECTED";

            roleDetail.appendChild(roleName);

            information.append(
                label,
                championName,
                championTitle,
                divider,
                skinDetail,
                roleDetail
            );

            card.append(artwork, information);

            targetChampion.appendChild(card);

        }

        introduction.hidden = true;
        configurator.hidden = false;

        scrollToTop();

    } catch (error) {

        console.error(
            "Could not load duo champions into the Forge:",
            error
        );

    }

});



/* =========================================================
   PLAYER ONE — PRIMARY RUNE SELECTION
========================================================= */

function showPlayerOneKeystones(path) {

    const selectionArea = document.getElementById(
        "duo-player-one-rune-selection"
    );

    if (!selectionArea) return;

    let runeSection = document.getElementById(
        "duo-player-one-primary-runes"
    );

    if (!runeSection) {

        runeSection = document.createElement("div");
        runeSection.id = "duo-player-one-primary-runes";

        selectionArea.appendChild(runeSection);

    }

    runeSection.replaceChildren();

    path.slots.forEach((slot, index) => {

        const heading = document.createElement("h6");

        heading.textContent =
            index === 0
                ? "Choose Your Keystone"
                : `Choose Primary Rune ${index}`;

        runeSection.appendChild(heading);

        const runeRow = document.createElement("div");
        runeRow.classList.add("duo-rune-choice-row");

        slot.runes.forEach(rune => {

            const button = document.createElement("button");
            button.type = "button";

            button.classList.add(
                index === 0
                    ? "duo-keystone-card"
                    : "duo-primary-rune-card"
            );

            const icon = document.createElement("img");

            icon.src =
    `https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`;

            icon.alt = rune.name;

            const name = document.createElement("span");
            name.textContent = rune.name;

            button.append(icon, name);

            const savedRunes = duoSelections.playerOne.runes || {};

            const savedValue =
                index === 0
                    ? savedRunes.keystone
                    : savedRunes[`primaryRune${index}`];

            if (Number(savedValue) === Number(rune.id)) {
                button.classList.add("selected");
            }

            button.addEventListener("click", () => {

                if (index === 0) {

                    duoSelections.playerOne.runes.keystone = rune.id;
                    duoSelections.playerOne.runes.keystoneName = rune.name;

                } else {

                    duoSelections.playerOne.runes[
                        `primaryRune${index}`
                    ] = rune.id;

                    duoSelections.playerOne.runes[
                        `primaryRune${index}Name`
                    ] = rune.name;

                }

                saveDuoSelections();

                runeRow.querySelectorAll("button").forEach(card => {
                    card.classList.remove("selected");
                });

                button.classList.add("selected");

                console.log("Player One selected rune:", rune.name);

            });

            runeRow.appendChild(button);

        });

        runeSection.appendChild(runeRow);

    });

    showPlayerOneSecondaryPath(window.duoRunePathsCache);
}


/* =========================================================
   PLAYER ONE — SECONDARY RUNE PATH
========================================================= */

function showPlayerOneSecondaryPath(runePaths) {

    const selectionArea = document.getElementById(
        "duo-player-one-rune-selection"
    );

    if (!selectionArea) return;

    let secondarySection = document.getElementById(
        "duo-player-one-secondary-runes"
    );

    if (!secondarySection) {
        secondarySection = document.createElement("div");
        secondarySection.id = "duo-player-one-secondary-runes";
        selectionArea.appendChild(secondarySection);
    }

    secondarySection.replaceChildren();

    const heading = document.createElement("h6");
    heading.textContent = "Choose Your Secondary Path";

    secondarySection.appendChild(heading);

    const runePathRow = document.createElement("div");
    runePathRow.classList.add("duo-rune-path-row", "duo-secondary-path-row");

    runePaths.forEach(path => {
        console.log("SECONDARY PATH:", path.id, path.name);
        if (
            Number(path.id) ===
            Number(duoSelections.playerOne.runes?.primaryPath)
        ) return;

        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("duo-rune-path-card");

      const icon = document.createElement("img");
        icon.alt = path.name;
        const name = document.createElement("span");
        name.textContent = path.name;

        button.append(icon, name);

        if (
            Number(duoSelections.playerOne.runes?.secondaryPath) ===
            Number(path.id)
        ) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

            duoSelections.playerOne.runes.secondaryPath = path.id;
            duoSelections.playerOne.runes.secondaryPathName = path.name;

            duoSelections.playerOne.runes.secondaryRune1 = null;
            duoSelections.playerOne.runes.secondaryRune2 = null;

            saveDuoSelections();

            runePathRow.querySelectorAll(
                ".duo-rune-path-card"
            ).forEach(card => {
                card.classList.remove("selected");
            });

            button.classList.add("selected");

            showPlayerOneSecondaryRunes(path);

            console.log("Player One secondary path:", path.name);

        });

        runePathRow.appendChild(button);

    });

    secondarySection.appendChild(runePathRow);

    showPlayerOneStatShards(secondarySection);
}


/* =========================================================
   PLAYER ONE — SECONDARY RUNE CHOICES
========================================================= */

function showPlayerOneSecondaryRunes(path) {

    const secondarySection = document.getElementById(
        "duo-player-one-secondary-runes"
    );

    if (!secondarySection) return;

    let runeChoices = document.getElementById(
        "duo-player-one-secondary-rune-choices"
    );

    if (!runeChoices) {

        runeChoices = document.createElement("div");
        runeChoices.id = "duo-player-one-secondary-rune-choices";

        secondarySection.appendChild(runeChoices);

    }

    runeChoices.replaceChildren();

    const heading = document.createElement("h6");
    heading.textContent = "Choose Two Secondary Runes";

    runeChoices.appendChild(heading);

    const runeData = duoSelections.playerOne.runes;

    function getSavedRow(runeId, savedRow) {

        if (savedRow !== undefined && savedRow !== null) {
            return Number(savedRow);
        }

        for (let i = 1; i < path.slots.length; i++) {

            if (
                path.slots[i].runes.some(
                    rune => Number(rune.id) === Number(runeId)
                )
            ) {
                return i;
            }

        }

        return null;
    }

    let selected = [];

    if (runeData.secondaryRune1) {

        selected.push({
            id: Number(runeData.secondaryRune1),
            row: getSavedRow(
                runeData.secondaryRune1,
                runeData.secondaryRune1Row
            )
        });

    }

    if (runeData.secondaryRune2) {

        selected.push({
            id: Number(runeData.secondaryRune2),
            row: getSavedRow(
                runeData.secondaryRune2,
                runeData.secondaryRune2Row
            )
        });

    }

    path.slots.slice(1).forEach((slot, index) => {

        const rowNumber = index + 1;

        const rowHeading = document.createElement("p");
        rowHeading.textContent = `Rune Row ${rowNumber}`;

        runeChoices.appendChild(rowHeading);

        const runeRow = document.createElement("div");
        runeRow.classList.add("duo-rune-choice-row");

        slot.runes.forEach(rune => {

            const button = document.createElement("button");
            button.type = "button";
            button.classList.add("duo-secondary-rune-card");

            const icon = document.createElement("img");

                icon.src =
    `https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`;
            icon.alt = rune.name;

            const name = document.createElement("span");
            name.textContent = rune.name;

            button.append(icon, name);

            if (
                selected.some(choice => choice.id === Number(rune.id))
            ) {
                button.classList.add("selected");
            }

            button.addEventListener("click", () => {

                const existingIndex = selected.findIndex(
                    choice => choice.id === Number(rune.id)
                );

                if (existingIndex !== -1) {

                    selected.splice(existingIndex, 1);

                } else {

                    const sameRowIndex = selected.findIndex(
                        choice => choice.row === rowNumber
                    );

                    if (sameRowIndex !== -1) {

                        selected.splice(sameRowIndex, 1);

                    } else if (selected.length >= 2) {

                        return;

                    }

                    selected.push({
                        id: Number(rune.id),
                        row: rowNumber
                    });

                }

                selected.sort((a, b) => a.row - b.row);

                runeData.secondaryRune1 = selected[0]?.id ?? null;
                runeData.secondaryRune1Row = selected[0]?.row ?? null;

                runeData.secondaryRune2 = selected[1]?.id ?? null;
                runeData.secondaryRune2Row = selected[1]?.row ?? null;

                runeData.secondaryRune1Name =
                    selected[0]
                        ? path.slots[selected[0].row].runes.find(
                            item => Number(item.id) === selected[0].id
                        )?.name ?? null
                        : null;

                runeData.secondaryRune2Name =
                    selected[1]
                        ? path.slots[selected[1].row].runes.find(
                            item => Number(item.id) === selected[1].id
                        )?.name ?? null
                        : null;

                saveDuoSelections();

                showPlayerOneSecondaryRunes(path);

            });

            runeRow.appendChild(button);

        });

        runeChoices.appendChild(runeRow);

    });

}


/* =========================================================
   PLAYER ONE — STAT SHARDS
========================================================= */

function showPlayerOneStatShards(container) {

    let section = document.getElementById(
        "duo-player-one-stat-shards"
    );

    if (!section) {

        section = document.createElement("div");
        section.id = "duo-player-one-stat-shards";

        container.appendChild(section);

    }

    section.replaceChildren();

    const heading = document.createElement("h6");
    heading.textContent = "Choose Your Stat Shards";

    section.appendChild(heading);

    const statRows = [
        {
            key: "statOffense",
            name: "Offense",
            options: [
                { id: 5008, name: "Adaptive Force", icon: "statmodsadaptiveforceicon.png" },
                { id: 5005, name: "Attack Speed", icon: "statmodsattackspeedicon.png" },
                { id: 5007, name: "Ability Haste", icon: "statmodscdrscalingicon.png" }
            ]
        },
        {
            key: "statFlex",
            name: "Flex",
            options: [
                { id: 5008, name: "Adaptive Force", icon: "statmodsadaptiveforceicon.png" },
                { id: 5010, name: "Move Speed", icon: "statmodsmovementspeedicon.png" },
                { id: 5011, name: "Health Scaling", icon: "statmodshealthscalingicon.png" }
            ]
        },
        {
            key: "statDefense",
            name: "Defense",
            options: [
                { id: 5012, name: "Health", icon: "statmodshealthplusicon.png" },
                { id: 5013, name: "Tenacity and Slow Resist", icon: "statmodstenacityicon.png" },
                { id: 5011, name: "Health Scaling", icon: "statmodshealthscalingicon.png" }
            ]
        }
    ];

    const savedRunes = duoSelections.playerOne.runes;

    statRows.forEach(row => {

        const rowHeading = document.createElement("p");
        rowHeading.textContent = row.name;

        section.appendChild(rowHeading);

        const choices = document.createElement("div");
        choices.classList.add("duo-rune-choice-row");

        row.options.forEach(option => {

            const button = document.createElement("button");
            button.type = "button";
            button.classList.add("duo-stat-shard-card");

            const icon = document.createElement("img");

            icon.src =
                `https://raw.communitydragon.org/latest/game/assets/perks/statmods/${option.icon}`;

            icon.alt = option.name;

            const name = document.createElement("span");
            name.textContent = option.name;

            button.append(icon, name);

            if (Number(savedRunes[row.key]) === option.id) {
                button.classList.add("selected");
                button.style.outline = "2px solid #a78bfa";
            }

            button.addEventListener("click", () => {

                savedRunes[row.key] = option.id;
                savedRunes[`${row.key}Name`] = option.name;

                saveDuoSelections();

                showPlayerOneStatShards(container);

                console.log(
                    "[PLAYER ONE STAT SHARD]",
                    row.name,
                    option.name,
                    savedRunes
                );

            });

            choices.appendChild(button);

        });

        section.appendChild(choices);

    });

}


/* =========================================================
   PLAYER ONE — RUNE DEBUG LISTENER
========================================================= */

document.addEventListener("click", event => {

    if (event.target.closest(
        "#duo-player-one-rune-selection button"
    )) {

        console.log("Rune button clicked!");

        console.log(
            "Saved runes:",
            duoSelections.playerOne.runes
        );

    }

});


/* =========================================================
   MISSION 03 — PLAYER ONE SUMMONER SPELLS
========================================================= */

const playerOneSpellsBegin = document.getElementById(
    "duo-player-one-spells-begin"
);

playerOneSpellsBegin?.addEventListener("click", async () => {
    if (!mission03ForgeRestoring) {
    setMission03ForgeStage("playerOneSpells");
}
    const selectionArea = document.getElementById(
        "duo-player-one-spell-selection"
    );

    if (!selectionArea) return;

    try {

        if (!window.duoLatestVersion) {

            const versionsResponse = await fetch(
                "https://ddragon.leagueoflegends.com/api/versions.json"
            );

            const versions = await versionsResponse.json();
            window.duoLatestVersion = versions[0];

        }

        const response = await fetch(
            `https://ddragon.leagueoflegends.com/cdn/${window.duoLatestVersion}/data/en_US/summoner.json`
        );

        if (!response.ok) {
            throw new Error("Could not load summoner spells.");
        }

        const spellData = await response.json();

        const spells = Object.values(spellData.data).filter(spell =>
            spell.modes?.includes("CLASSIC")
        );

        window.duoPlayerOneSpellCache = spells;

        selectionArea.hidden = false;
        playerOneSpellsBegin.hidden = true;

        renderPlayerOneSummonerSpells();

    } catch (error) {

        console.error(
            "Could not load Player One summoner spells:",
            error
        );

    }

});


/* =========================================================
   PLAYER ONE — SUMMONER SPELL SELECTION
========================================================= */


function renderPlayerOneSummonerSpells() {

    const selectionArea = document.getElementById(
        "duo-player-one-spell-selection"
    );

    if (!selectionArea) return;

    selectionArea.replaceChildren();


    const spellGrid = document.createElement("div");
    spellGrid.classList.add("duo-rune-choice-row");

    const savedSpells =
        duoSelections.playerOne.summonerSpells || [];

    window.duoPlayerOneSpellCache.forEach(spell => {

        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("duo-summoner-spell-card");

        const icon = document.createElement("img");

        icon.src =
            `https://ddragon.leagueoflegends.com/cdn/${window.duoLatestVersion}/img/spell/${spell.image.full}`;

        icon.alt = spell.name;

        const name = document.createElement("span");
        name.textContent = spell.name;

        button.append(icon, name);

        if (savedSpells.some(saved => saved.id === spell.id)) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

            const currentSpells =
                duoSelections.playerOne.summonerSpells || [];

            const existingIndex = currentSpells.findIndex(
                saved => saved.id === spell.id
            );

            if (existingIndex !== -1) {

                currentSpells.splice(existingIndex, 1);

            } else {

                if (currentSpells.length >= 2) return;

                currentSpells.push({
                    id: spell.id,
                    name: spell.name
                });

            }

            duoSelections.playerOne.summonerSpells = currentSpells;

            saveDuoSelections();

            renderPlayerOneSummonerSpells();

        });

        spellGrid.appendChild(button);

    });

    selectionArea.appendChild(spellGrid);


    /* CONTINUE TO PLAYER TWO */

    if (savedSpells.length === 2) {

        const continueButton = document.createElement("button");

        continueButton.type = "button";
        continueButton.classList.add("story-next-button");

        continueButton.innerHTML =
            'CONTINUE TO PLAYER TWO <span>→</span>';

        continueButton.addEventListener("click", () => {
             setMission03ForgeStage("playerTwoRunes");
            const playerOnePanel = document.getElementById(
                "duo-player-one-build"
            );

            const playerTwoPanel = document.getElementById(
                "duo-player-two-build"
            );

            if (playerOnePanel) playerOnePanel.hidden = true;
            if (playerTwoPanel) playerTwoPanel.hidden = false;

            scrollToTop();

        });

        selectionArea.appendChild(continueButton);

    }

}


/* =========================================================
   MISSION 03 — PLAYER TWO RUNE PATHS
========================================================= */


const playerTwoRunesBegin = document.getElementById(
    "duo-player-two-runes-begin"
);

playerTwoRunesBegin?.addEventListener("click", async () => {
    setMission03ForgeStage("playerTwoRunes");

    const selectionArea = document.getElementById(
        "duo-player-two-rune-selection"
    );

    if (!selectionArea) return;

    try {

        const versionsResponse = await fetch(
            "https://ddragon.leagueoflegends.com/api/versions.json"
        );

        const versions = await versionsResponse.json();
        window.duoLatestVersion = versions[0];

        const runesResponse = await fetch(
            `https://ddragon.leagueoflegends.com/cdn/${window.duoLatestVersion}/data/en_US/runesReforged.json`
        );

        window.duoRunePathsCache = await runesResponse.json();

        const runePaths = window.duoRunePathsCache;

        selectionArea.replaceChildren();

        const heading = document.createElement("h6");
        heading.textContent = "Choose Your Primary Path";

        selectionArea.appendChild(heading);

        const runePathRow = document.createElement("div");
        runePathRow.classList.add("duo-rune-path-row");

        runePaths.forEach(path => {

            const button = document.createElement("button");
            button.type = "button";
            button.classList.add("duo-rune-path-card");

            const icon = document.createElement("img");
            icon.src =
                `https://ddragon.leagueoflegends.com/cdn/img/${path.icon}`;
            icon.alt = path.name;

            const name = document.createElement("span");
            name.textContent = path.name;

            button.append(icon, name);

            if (
                Number(duoSelections.playerTwo.runes?.primaryPath) ===
                Number(path.id)
            ) {
                button.classList.add("selected");
            }

            button.addEventListener("click", () => {

                duoSelections.playerTwo.runes = {
                    primaryPath: path.id,
                    primaryPathName: path.name,
                    keystone: null
                };

                saveDuoSelections();

                runePathRow.querySelectorAll(
                    ".duo-rune-path-card"
                ).forEach(card => {
                    card.classList.remove("selected");
                });

                button.classList.add("selected");

                showPlayerTwoKeystones(path);

            });

            runePathRow.appendChild(button);

        });

        selectionArea.appendChild(runePathRow);

        selectionArea.hidden = false;
        playerTwoRunesBegin.hidden = true;

        const savedPath = runePaths.find(path =>
            Number(path.id) ===
            Number(duoSelections.playerTwo.runes?.primaryPath)
        );

        if (savedPath) {
            showPlayerTwoKeystones(savedPath);
        }

    } catch (error) {

        console.error("Could not load Player Two rune paths:", error);

    }

});



/* =========================================================
   PLAYER TWO — PRIMARY RUNE SELECTION
========================================================= */

function showPlayerTwoKeystones(path) {

    const selectionArea = document.getElementById(
        "duo-player-two-rune-selection"
    );

    if (!selectionArea) return;

    let runeSection = document.getElementById(
        "duo-player-two-primary-runes"
    );

    if (!runeSection) {

        runeSection = document.createElement("div");
        runeSection.id = "duo-player-two-primary-runes";

        selectionArea.appendChild(runeSection);

    }

    runeSection.replaceChildren();

    path.slots.forEach((slot, index) => {

        const heading = document.createElement("h6");

        heading.textContent =
            index === 0
                ? "Choose Your Keystone"
                : `Choose Primary Rune ${index}`;

        runeSection.appendChild(heading);

        const runeRow = document.createElement("div");
        runeRow.classList.add("duo-rune-choice-row");

        slot.runes.forEach(rune => {

            const button = document.createElement("button");
            button.type = "button";

            button.classList.add(
                index === 0
                    ? "duo-keystone-card"
                    : "duo-primary-rune-card"
            );

            const icon = document.createElement("img");

            icon.src =
    `https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`;

            icon.alt = rune.name;

            const name = document.createElement("span");
            name.textContent = rune.name;

            button.append(icon, name);

            const savedRunes = duoSelections.playerTwo.runes || {};

            const savedValue =
                index === 0
                    ? savedRunes.keystone
                    : savedRunes[`primaryRune${index}`];

            if (Number(savedValue) === Number(rune.id)) {
                button.classList.add("selected");
            }

            button.addEventListener("click", () => {

                if (index === 0) {

                    duoSelections.playerTwo.runes.keystone = rune.id;
                    duoSelections.playerTwo.runes.keystoneName = rune.name;

                } else {

                    duoSelections.playerTwo.runes[
                        `primaryRune${index}`
                    ] = rune.id;

                    duoSelections.playerTwo.runes[
                        `primaryRune${index}Name`
                    ] = rune.name;

                }

                saveDuoSelections();

                runeRow.querySelectorAll("button").forEach(card => {
                    card.classList.remove("selected");
                });

                button.classList.add("selected");

                console.log("Player Two selected rune:", rune.name);

            });

            runeRow.appendChild(button);

        });

        runeSection.appendChild(runeRow);

    });

    showPlayerTwoSecondaryPath(window.duoRunePathsCache);
}


/* =========================================================
   PLAYER TWO — SECONDARY RUNE PATH
========================================================= */


/* =========================================================
   PLAYER TWO — SECONDARY RUNE PATH
========================================================= */

function showPlayerTwoSecondaryPath(runePaths) {

    const selectionArea = document.getElementById(
        "duo-player-two-rune-selection"
    );

    if (!selectionArea) return;

    let secondarySection = document.getElementById(
        "duo-player-two-secondary-runes"
    );

    if (!secondarySection) {
        secondarySection = document.createElement("div");
        secondarySection.id = "duo-player-two-secondary-runes";
        selectionArea.appendChild(secondarySection);
    }

    secondarySection.replaceChildren();

    const heading = document.createElement("h6");
    heading.textContent = "Choose Your Secondary Path";
    secondarySection.appendChild(heading);

    // Create the path row outside the if block
    const runePathRow = document.createElement("div");
    runePathRow.classList.add(
        "duo-rune-path-row",
        "duo-secondary-path-row"
    );

    runePaths.forEach(path => {

        if (
            Number(path.id) ===
            Number(duoSelections.playerTwo.runes?.primaryPath)
        ) return;

        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("duo-rune-path-card");

        const icon = document.createElement("img");
        icon.src =
            `https://ddragon.leagueoflegends.com/cdn/img/${path.icon}`;
        icon.alt = path.name;

        const name = document.createElement("span");
        name.textContent = path.name;

        button.append(icon, name);

        if (
            Number(duoSelections.playerTwo.runes?.secondaryPath) ===
            Number(path.id)
        ) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

            duoSelections.playerTwo.runes.secondaryPath = path.id;
            duoSelections.playerTwo.runes.secondaryPathName = path.name;

            duoSelections.playerTwo.runes.secondaryRune1 = null;
            duoSelections.playerTwo.runes.secondaryRune2 = null;

            saveDuoSelections();

            runePathRow.querySelectorAll(
                ".duo-rune-path-card"
            ).forEach(card => {
                card.classList.remove("selected");
            });

            button.classList.add("selected");

            showPlayerTwoSecondaryRunes(path);

            console.log("Player Two secondary path:", path.name);

        });

        runePathRow.appendChild(button);

    });

    // Add the path row before the stat shards
    secondarySection.appendChild(runePathRow);

}


/* =========================================================
   PLAYER TWO — SECONDARY RUNE CHOICES
========================================================= */

function showPlayerTwoSecondaryRunes(path) {

    const secondarySection = document.getElementById(
        "duo-player-two-secondary-runes"
    );

    if (!secondarySection) return;

    let runeChoices = document.getElementById(
        "duo-player-two-secondary-rune-choices"
    );

    if (!runeChoices) {

        runeChoices = document.createElement("div");
        runeChoices.id = "duo-player-two-secondary-rune-choices";

        secondarySection.appendChild(runeChoices);

    }

    runeChoices.replaceChildren();

    const heading = document.createElement("h6");
    heading.textContent = "Choose Two Secondary Runes";

    runeChoices.appendChild(heading);

    const runeData = duoSelections.playerTwo.runes;

    function getSavedRow(runeId, savedRow) {

        if (savedRow !== undefined && savedRow !== null) {
            return Number(savedRow);
        }

        for (let i = 1; i < path.slots.length; i++) {

            if (
                path.slots[i].runes.some(
                    rune => Number(rune.id) === Number(runeId)
                )
            ) {
                return i;
            }

        }

        return null;
    }

    let selected = [];

    if (runeData.secondaryRune1) {

        selected.push({
            id: Number(runeData.secondaryRune1),
            row: getSavedRow(
                runeData.secondaryRune1,
                runeData.secondaryRune1Row
            )
        });

    }

    if (runeData.secondaryRune2) {

        selected.push({
            id: Number(runeData.secondaryRune2),
            row: getSavedRow(
                runeData.secondaryRune2,
                runeData.secondaryRune2Row
            )
        });

    }

    path.slots.slice(1).forEach((slot, index) => {

        const rowNumber = index + 1;

        const rowHeading = document.createElement("p");
        rowHeading.textContent = `Rune Row ${rowNumber}`;

        runeChoices.appendChild(rowHeading);

        const runeRow = document.createElement("div");
        runeRow.classList.add("duo-rune-choice-row");

        slot.runes.forEach(rune => {

            const button = document.createElement("button");
            button.type = "button";
            button.classList.add("duo-secondary-rune-card");

            const icon = document.createElement("img");

                icon.src =
    `https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`;

            icon.alt = rune.name;

            const name = document.createElement("span");
            name.textContent = rune.name;

            button.append(icon, name);

            if (
                selected.some(choice => choice.id === Number(rune.id))
            ) {
                button.classList.add("selected");
            }

            button.addEventListener("click", () => {

                const existingIndex = selected.findIndex(
                    choice => choice.id === Number(rune.id)
                );

                if (existingIndex !== -1) {

                    selected.splice(existingIndex, 1);

                } else {

                    const sameRowIndex = selected.findIndex(
                        choice => choice.row === rowNumber
                    );

                    if (sameRowIndex !== -1) {

                        selected.splice(sameRowIndex, 1);

                    } else if (selected.length >= 2) {

                        return;

                    }

                    selected.push({
                        id: Number(rune.id),
                        row: rowNumber
                    });

                }

                selected.sort((a, b) => a.row - b.row);

                runeData.secondaryRune1 = selected[0]?.id ?? null;
                runeData.secondaryRune1Row = selected[0]?.row ?? null;

                runeData.secondaryRune2 = selected[1]?.id ?? null;
                runeData.secondaryRune2Row = selected[1]?.row ?? null;

                runeData.secondaryRune1Name =
                    selected[0]
                        ? path.slots[selected[0].row].runes.find(
                            item => Number(item.id) === selected[0].id
                        )?.name ?? null
                        : null;

                runeData.secondaryRune2Name =
                    selected[1]
                        ? path.slots[selected[1].row].runes.find(
                            item => Number(item.id) === selected[1].id
                        )?.name ?? null
                        : null;

                saveDuoSelections();

showPlayerTwoSecondaryRunes(path);

if (selected.length === 2) {
    showPlayerTwoStatShards(secondarySection);
}

            });

            runeRow.appendChild(button);

        });

        runeChoices.appendChild(runeRow);

    });

}


/* =========================================================
   PLAYER TWO — STAT SHARDS
========================================================= */

function showPlayerTwoStatShards(container) {

    let section = document.getElementById(
        "duo-player-two-stat-shards"
    );

    if (!section) {

        section = document.createElement("div");
        section.id = "duo-player-two-stat-shards";

        container.appendChild(section);

    }

    section.replaceChildren();

    const heading = document.createElement("h6");
    heading.textContent = "Choose Your Stat Shards";

    section.appendChild(heading);

    const statRows = [
        {
            key: "statOffense",
            name: "Offense",
            options: [
                { id: 5008, name: "Adaptive Force", icon: "statmodsadaptiveforceicon.png" },
                { id: 5005, name: "Attack Speed", icon: "statmodsattackspeedicon.png" },
                { id: 5007, name: "Ability Haste", icon: "statmodscdrscalingicon.png" }
            ]
        },
        {
            key: "statFlex",
            name: "Flex",
            options: [
                { id: 5008, name: "Adaptive Force", icon: "statmodsadaptiveforceicon.png" },
                { id: 5010, name: "Move Speed", icon: "statmodsmovementspeedicon.png" },
                { id: 5011, name: "Health Scaling", icon: "statmodshealthscalingicon.png" }
            ]
        },
        {
            key: "statDefense",
            name: "Defense",
            options: [
                { id: 5012, name: "Health", icon: "statmodshealthplusicon.png" },
                { id: 5013, name: "Tenacity and Slow Resist", icon: "statmodstenacityicon.png" },
                { id: 5011, name: "Health Scaling", icon: "statmodshealthscalingicon.png" }
            ]
        }
    ];

    const savedRunes = duoSelections.playerTwo.runes;

    statRows.forEach(row => {

        const rowHeading = document.createElement("p");
        rowHeading.textContent = row.name;

        section.appendChild(rowHeading);

        const choices = document.createElement("div");
        choices.classList.add("duo-rune-choice-row");

        row.options.forEach(option => {

            const button = document.createElement("button");
            button.type = "button";
            button.classList.add("duo-stat-shard-card");

            const icon = document.createElement("img");

            icon.src =
                `https://raw.communitydragon.org/latest/game/assets/perks/statmods/${option.icon}`;

            icon.alt = option.name;

            const name = document.createElement("span");
            name.textContent = option.name;

            button.append(icon, name);

            if (Number(savedRunes[row.key]) === option.id) {
                button.classList.add("selected");
                button.style.outline = "2px solid #a78bfa";
            }

            button.addEventListener("click", () => {

                savedRunes[row.key] = option.id;
                savedRunes[`${row.key}Name`] = option.name;

                saveDuoSelections();

                showPlayerTwoStatShards(container);

                console.log(
                    "[PLAYER TWO STAT SHARD]",
                    row.name,
                    option.name,
                    savedRunes
                );

            });

            choices.appendChild(button);

        });

        section.appendChild(choices);

    });

}


/* =========================================================
   PLAYER TWO — RUNE DEBUG LISTENER
========================================================= */

document.addEventListener("click", event => {

    if (event.target.closest(
        "#duo-player-two-rune-selection button"
    )) {

        console.log("Player Two rune button clicked!");

        console.log(
            "Saved runes:",
            duoSelections.playerTwo.runes
        );

    }

});

/* =========================================================
   MISSION 03 — PLAYER TWO SUMMONER SPELLS
========================================================= */

const playerTwoSpellsBegin = document.getElementById(
    "duo-player-two-spells-begin"
);

playerTwoSpellsBegin?.addEventListener("click", async () => {
    if (!mission03ForgeRestoring) {
    setMission03ForgeStage("playerTwoSpells");
}
    const selectionArea = document.getElementById(
        "duo-player-two-spell-selection"
    );

    if (!selectionArea) return;

    try {

        if (!window.duoLatestVersion) {

            const versionsResponse = await fetch(
                "https://ddragon.leagueoflegends.com/api/versions.json"
            );

            const versions = await versionsResponse.json();
            window.duoLatestVersion = versions[0];

        }

        const response = await fetch(
            `https://ddragon.leagueoflegends.com/cdn/${window.duoLatestVersion}/data/en_US/summoner.json`
        );

        if (!response.ok) {
            throw new Error("Could not load summoner spells.");
        }

        const spellData = await response.json();

        const spells = Object.values(spellData.data).filter(spell =>
            spell.modes?.includes("CLASSIC")
        );

        window.duoPlayerTwoSpellCache = spells;

        selectionArea.hidden = false;
        playerTwoSpellsBegin.hidden = true;

        renderPlayerTwoSummonerSpells();

    } catch (error) {

        console.error(
            "Could not load Player Two summoner spells:",
            error
        );

    }

});


/* =========================================================
   PLAYER TWO — SUMMONER SPELL SELECTION
========================================================= */

function renderPlayerTwoSummonerSpells() {

    const selectionArea = document.getElementById(
        "duo-player-two-spell-selection"
    );

    if (!selectionArea) return;

    selectionArea.replaceChildren();



    const spellGrid = document.createElement("div");
    spellGrid.classList.add("duo-rune-choice-row");

    const savedSpells =
        duoSelections.playerTwo.summonerSpells || [];

    window.duoPlayerTwoSpellCache.forEach(spell => {

        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("duo-summoner-spell-card");

        const icon = document.createElement("img");
        icon.src =
    `https://ddragon.leagueoflegends.com/cdn/${window.duoLatestVersion}/img/spell/${spell.image.full}`;

icon.alt = spell.name;
        

        const name = document.createElement("span");
        name.textContent = spell.name;

        button.append(icon, name);

        if (savedSpells.some(saved => saved.id === spell.id)) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

            const currentSpells =
                duoSelections.playerTwo.summonerSpells || [];

            const existingIndex = currentSpells.findIndex(
                saved => saved.id === spell.id
            );

            if (existingIndex !== -1) {

                currentSpells.splice(existingIndex, 1);

            } else {

                if (currentSpells.length >= 2) return;

                currentSpells.push({
                    id: spell.id,
                    name: spell.name
                });

            }

            duoSelections.playerTwo.summonerSpells = currentSpells;

            saveDuoSelections();

            renderPlayerTwoSummonerSpells();

            console.log(
                "Player Two summoner spells:",
                duoSelections.playerTwo.summonerSpells
            );

        });

        spellGrid.appendChild(button);

    });

    selectionArea.appendChild(spellGrid);


    /* PLAYER TWO BUILD COMPLETE */

    if (savedSpells.length === 2) {

        const completionButton = document.createElement("button");

        completionButton.type = "button";
        completionButton.classList.add("story-next-button");

        completionButton.innerHTML =
            'COMPLETE THE FORGE <span>→</span>';

       completionButton.addEventListener("click", () => {

    setMission03ForgeStage("complete");

    localStorage.setItem(
        "mission03Objective02Complete",
        "true"
    );

    localStorage.setItem(
        "mission03ObjectiveProgress",
        "2"
    );

    updateMission03Progress();
    updateMission03Progress();

document.querySelectorAll(
    "#page-mission-03 .mission-screen"
).forEach(screen => {
    screen.classList.remove("active");
});

document.getElementById(
    "mission-03-story-3"
).classList.add("active");

scrollToTop();
    console.log("Both champion builds are ready!");

});
        selectionArea.appendChild(completionButton);

    }

}
/* =========================================================
   MISSION 03 — OBJECTIVE 03: THE DUO
========================================================= */


/* =========================================================
   MISSION 03 — OBJECTIVE 03: THE DUO
========================================================= */

const duoInventoryBegin = document.getElementById(
    "duo-inventory-begin"
);

let duoLatestVersion = null;
let duoItemsCache = [];

let duoPlayerOneInventory = JSON.parse(
    localStorage.getItem("mission03PlayerOneInventory") || "[]"
);
let duoPlayerTwoInventory = JSON.parse(
    localStorage.getItem("mission03PlayerTwoInventory") || "[]"
);
/* LOAD ITEM DATA */

async function loadDuoInventoryItems() {

    if (duoItemsCache.length > 0) return duoItemsCache;

    const versionsResponse = await fetch(
        "https://ddragon.leagueoflegends.com/api/versions.json"
    );

    const versions = await versionsResponse.json();

    duoLatestVersion = versions[0];

    const itemsResponse = await fetch(
        `https://ddragon.leagueoflegends.com/cdn/${duoLatestVersion}/data/en_US/item.json`
    );

    const itemData = await itemsResponse.json();

    duoItemsCache = Object.entries(itemData.data)
        .filter(([id, item]) =>
            item.maps?.["11"] &&
            item.gold?.purchasable &&
            item.gold?.total > 0 &&
            !item.hideFromAll
        )
        .map(([id, item]) => ({
            id,
            name: item.name,
            description: item.description
                .replace(/<[^>]*>/g, " ")
                .replace(/\s+/g, " ")
                .trim(),
            price: item.gold.total,
            image: `https://ddragon.leagueoflegends.com/cdn/${duoLatestVersion}/img/item/${item.image.full}`
        }));

    return duoItemsCache;
}

/* RENDER ONE CHAMPION'S FINAL BUILD */


/* =========================================================
   MISSION 03 — FINAL REVIEW · CHAMPION BUILD
========================================================= */

async function renderDuoPlayerReview(player, container) {

    const selections = duoSelections[player];
    const runes = selections.runes || {};

    const inventory = player === "playerOne"
        ? duoPlayerOneInventory
        : duoPlayerTwoInventory;

    const championId = selections.champion;

    if (!championId) return;

    /* LOAD DATA DRAGON VERSION */

    if (!duoLatestVersion) {

        const versionsResponse = await fetch(
            "https://ddragon.leagueoflegends.com/api/versions.json"
        );

        const versions = await versionsResponse.json();
        duoLatestVersion = versions[0];

    }

    /* LOAD CHAMPION DATA */

    const response = await fetch(
        `https://ddragon.leagueoflegends.com/cdn/${duoLatestVersion}/data/en_US/champion/${championId}.json`
    );

    const details = await response.json();
    const champion = details.data[championId];

    const selectedSkin = champion.skins.find(
        skin => Number(skin.num) === Number(selections.skin)
    );

    /* LOAD RUNE DATA */

    if (!window.duoRunePathsCache) {

        const runeResponse = await fetch(
            `https://ddragon.leagueoflegends.com/cdn/${duoLatestVersion}/data/en_US/runesReforged.json`
        );

        window.duoRunePathsCache = await runeResponse.json();

    }

    const runePaths = window.duoRunePathsCache;

    /* LOAD SUMMONER SPELL DATA */

    const spellResponse = await fetch(
        `https://ddragon.leagueoflegends.com/cdn/${duoLatestVersion}/data/en_US/summoner.json`
    );

    const spellData = await spellResponse.json();

    const spellLookup = Object.values(spellData.data);

    /* FIND RUNE INFORMATION BY ID */

    function findRune(runeId) {

        if (!runeId) return null;

        for (const path of runePaths) {

            for (const slot of path.slots) {

                const rune = slot.runes.find(
                    item => Number(item.id) === Number(runeId)
                );

                if (rune) {
                    return {
                        name: rune.name,
                        icon: `https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`
                    };
                }

            }

        }

        return null;

    }

    /* CREATE ICON AND NAME CARD */

    function createBuildCard(name, icon, className = "") {

        const card = document.createElement("div");
        card.classList.add("duo-review-build-card");

        if (className) {
            card.classList.add(className);
        }

        if (icon) {

            const image = document.createElement("img");
            image.src = icon;
            image.alt = name;
            image.loading = "lazy";

            card.appendChild(image);

        }

        const label = document.createElement("span");
        label.textContent = name;

        card.appendChild(label);

        return card;

    }

    /* CREATE BUILD SECTION */

    function createBuildSection(title, className = "") {

        const section = document.createElement("section");
        section.classList.add("duo-review-build-section");

        if (className) {
            section.classList.add(className);
        }

        const heading = document.createElement("h5");
        heading.textContent = title;

        const content = document.createElement("div");
        content.classList.add("duo-review-build-grid");

        section.append(heading, content);

        return { section, content };

    }

    /* MAIN PLAYER CARD */

    const playerSection = document.createElement("div");
    playerSection.classList.add("duo-review-champion");

    /* CHAMPION ARTWORK */

    const artwork = document.createElement("img");

    artwork.src =
        `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${championId}_${selections.skin}.jpg`;

    artwork.alt = champion.name;
    artwork.classList.add("duo-review-artwork");

    /* PLAYER INFORMATION */

    const playerName = document.createElement("h4");
    playerName.textContent = selections.name || player;

    const championName = document.createElement("p");
    championName.textContent = champion.name;

    const skinName = document.createElement("p");
    skinName.textContent =
        selectedSkin?.name === "default"
            ? "Original Skin"
            : selectedSkin?.name || "Selected Skin";

    playerSection.append(
        artwork,
        playerName,
        championName,
        skinName
    );

    /* PRIMARY RUNES */

    const primary = createBuildSection("PRIMARY RUNES");

    const primaryPath = runePaths.find(
        path => Number(path.id) === Number(runes.primaryPath)
    );

    if (primaryPath) {

        primary.content.appendChild(
            createBuildCard(
                primaryPath.name,
                `https://ddragon.leagueoflegends.com/cdn/img/${primaryPath.icon}`,
                "duo-review-path-card"
            )
        );

    }

    const primaryIds = [
        runes.keystone,
        runes.primaryRune1,
        runes.primaryRune2,
        runes.primaryRune3
    ];

    primaryIds.forEach((id, index) => {

        const rune = findRune(id);

        if (!rune) return;

        primary.content.appendChild(
            createBuildCard(
                rune.name,
                rune.icon,
                index === 0 ? "duo-review-keystone" : ""
            )
        );

    });

    playerSection.appendChild(primary.section);

    /* SECONDARY RUNES */

    const secondary = createBuildSection("SECONDARY RUNES");

    const secondaryPath = runePaths.find(
        path => Number(path.id) === Number(runes.secondaryPath)
    );

    if (secondaryPath) {

        secondary.content.appendChild(
            createBuildCard(
                secondaryPath.name,
                `https://ddragon.leagueoflegends.com/cdn/img/${secondaryPath.icon}`,
                "duo-review-path-card"
            )
        );

    }

    [runes.secondaryRune1, runes.secondaryRune2].forEach(id => {

        const rune = findRune(id);

        if (!rune) return;

        secondary.content.appendChild(
            createBuildCard(rune.name, rune.icon)
        );

    });

    playerSection.appendChild(secondary.section);

    /* STAT SHARDS */

    const statShards = createBuildSection("STAT SHARDS");

    const statOptions = {
        5008: {
            name: "Adaptive Force",
            icon: "statmodsadaptiveforceicon.png"
        },
        5005: {
            name: "Attack Speed",
            icon: "statmodsattackspeedicon.png"
        },
        5007: {
            name: "Ability Haste",
            icon: "statmodscdrscalingicon.png"
        },
        5010: {
            name: "Move Speed",
            icon: "statmodsmovementspeedicon.png"
        },
        5011: {
            name: "Health Scaling",
            icon: "statmodshealthscalingicon.png"
        },
        5012: {
            name: "Health",
            icon: "statmodshealthplusicon.png"
        },
        5013: {
            name: "Tenacity and Slow Resist",
            icon: "statmodstenacityicon.png"
        }
    };

    [
        { key: "statOffense", label: "OFFENSE" },
        { key: "statFlex", label: "FLEX" },
        { key: "statDefense", label: "DEFENSE" }
    ].forEach(shard => {

        const option = statOptions[runes[shard.key]];

        if (!option) return;

        statShards.content.appendChild(
            createBuildCard(
                `${shard.label} · ${option.name}`,
                `https://raw.communitydragon.org/latest/game/assets/perks/statmods/${option.icon}`
            )
        );

    });

    playerSection.appendChild(statShards.section);

    /* SUMMONER SPELLS */

    const spells = createBuildSection("SUMMONER SPELLS");

    (selections.summonerSpells || []).forEach(selectedSpell => {

        const spell = spellLookup.find(
            item => item.id === selectedSpell.id
        );

        if (!spell) return;

        spells.content.appendChild(
            createBuildCard(
                spell.name,
                `https://ddragon.leagueoflegends.com/cdn/${duoLatestVersion}/img/spell/${spell.image.full}`
            )
        );

    });

    playerSection.appendChild(spells.section);

    /* INVENTORY */

    const inventorySection = createBuildSection("INVENTORY");

    inventory.forEach(item => {

        inventorySection.content.appendChild(
            createBuildCard(item.name, item.image)
        );

    });

    inventorySection.content.classList.add("duo-review-items");

    playerSection.appendChild(inventorySection.section);

    container.replaceChildren(playerSection);

}

/* RENDER BOTH PLAYER INVENTORIES */

function renderDuoInventory(player) {

    const isPlayerOne = player === "playerOne";

    const container = document.getElementById(
        isPlayerOne
            ? "duo-player-one-inventory"
            : "duo-player-two-inventory"
    );

    if (!container) return;

    const inventory = isPlayerOne
        ? duoPlayerOneInventory
        : duoPlayerTwoInventory;

    const storageKey = isPlayerOne
        ? "mission03PlayerOneInventory"
        : "mission03PlayerTwoInventory";

    const playerName = duoSelections[player].name ||
    (isPlayerOne ? "PLAYER ONE" : "PLAYER TWO");
    container.replaceChildren();

    const heading = document.createElement("h4");
    heading.textContent = `${playerName} · INVENTORY`;

    const description = document.createElement("p");
    description.textContent =
        "Choose six items for your champion.";

    const slots = document.createElement("div");
    slots.classList.add("duo-inventory-slots");

    for (let i = 0; i < 6; i++) {

        const item = inventory[i];

        const slot = document.createElement("div");
        slot.classList.add("duo-inventory-slot");

        if (item) {

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.name;

            const name = document.createElement("span");
            name.textContent = item.name;

            const remove = document.createElement("button");
            remove.type = "button";
            remove.textContent = "×";

            remove.addEventListener("click", () => {

                inventory.splice(i, 1);

                localStorage.setItem(
                    storageKey,
                    JSON.stringify(inventory)
                );

                renderDuoInventory(player);

            });

            slot.append(image, name, remove);

        } else {

            slot.textContent = `ITEM ${i + 1}`;

        }

        slots.appendChild(slot);

    }

    const search = document.createElement("input");
    search.type = "search";
    search.placeholder = "Search items...";
    search.classList.add("duo-item-search");

    const catalogue = document.createElement("div");
    catalogue.classList.add("duo-item-catalogue");

    function renderCatalogue(searchTerm = "") {

        catalogue.replaceChildren();

        const filteredItems = duoItemsCache.filter(item =>
            item.name.toLowerCase().includes(
                searchTerm.toLowerCase()
            )
        );

        filteredItems.forEach(item => {

            const button = document.createElement("button");
            button.type = "button";
            button.classList.add("duo-inventory-item");

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.name;

            const name = document.createElement("span");
            name.textContent = item.name;

            const price = document.createElement("span");
            price.textContent = `${item.price} gold`;

            button.append(image, name, price);

            button.addEventListener("click", () => {

                if (inventory.length >= 6) {
                    alert("Your inventory is full!");
                    return;
                }

                inventory.push(item);

                localStorage.setItem(
                    storageKey,
                    JSON.stringify(inventory)
                );

                renderDuoInventory(player);

            });

            catalogue.appendChild(button);

        });

    }

    search.addEventListener("input", () => {
        renderCatalogue(search.value);
    });

    renderCatalogue();

    
container.append(
    heading,
    description,
    slots,
    search,
    catalogue
);

/* PLAYER ONE CONTINUE BUTTON */


if (isPlayerOne) {

    const continueButton = document.createElement("button");

    continueButton.type = "button";
    continueButton.classList.add("story-next-button");
    continueButton.innerHTML =
        'CONTINUE TO PLAYER TWO <span>→</span>';

    continueButton.addEventListener("click", () => {

        if (inventory.length !== 6) {
            alert("Please choose all six items first!");
            return;
        }

        document.getElementById(
            "duo-player-one-inventory"
        ).hidden = true;

        const playerTwoInventory = document.getElementById(
    "duo-player-two-inventory"
);

playerTwoInventory.hidden = false;

renderPlayerTwoInventory();

playerTwoInventory.classList.remove("inventory-enter");
void playerTwoInventory.offsetWidth;
playerTwoInventory.classList.add("inventory-enter");
    });

    container.appendChild(continueButton);

} else {

    const reviewButton = document.createElement("button");

    reviewButton.type = "button";
    reviewButton.classList.add("story-next-button");
    reviewButton.innerHTML =
        'REVIEW OUR BUILDS <span>→</span>';

    reviewButton.addEventListener("click", async () => {

        if (inventory.length !== 6) {
            alert("Please choose all six items first!");
            return;
        }

        const configurator = document.getElementById(
            "duo-inventory-configurator"
        );

        const review = document.getElementById(
            "duo-final-review"
        );

        configurator.hidden = true;
        review.hidden = false;

        review.replaceChildren();

        const chapter = document.createElement("span");
chapter.classList.add("story-chapter");
chapter.textContent = "THE DUO · FINAL REVIEW";

const heading = document.createElement("h3");
heading.textContent = "Two Champions. One Team.";

const divider = document.createElement("div");
divider.classList.add("story-divider");

const description = document.createElement("p");
description.textContent =
    "The champions have been chosen. Their runes are forged, their spells prepared, and their inventories complete. Take a final look at your duo.";

review.append(
    chapter,
    heading,
    divider,
    description
);
/* BUILD REVIEW CONTAINERS */

const playerOneReview = document.createElement("div");
playerOneReview.classList.add("duo-review-player");
playerOneReview.id = "duo-review-player-one";

const playerTwoReview = document.createElement("div");
playerTwoReview.classList.add("duo-review-player");
playerTwoReview.id = "duo-review-player-two";

review.append(
    playerOneReview,
    playerTwoReview
);
/* LOAD BOTH CHAMPION REVIEWS */

await Promise.all([
    renderDuoPlayerReview("playerOne", playerOneReview),
    renderDuoPlayerReview("playerTwo", playerTwoReview)
]);
/* DUO NAME */

const duoNameSection = document.createElement("div");
duoNameSection.classList.add("duo-name-section");

const duoNameHeading = document.createElement("h4");
duoNameHeading.textContent = "Give Your Duo a Name";

const duoNameDescription = document.createElement("p");
duoNameDescription.textContent =
    "Every legendary team deserves a name. What will yours be?";

const duoNameInput = document.createElement("input");
duoNameInput.type = "text";
duoNameInput.id = "duo-name-input";
duoNameInput.placeholder = "Enter your duo name...";
duoNameInput.maxLength = 40;
duoNameInput.value =
    localStorage.getItem("mission03DuoName") || "";

duoNameSection.append(
    duoNameHeading,
    duoNameDescription,
    duoNameInput
);

review.appendChild(duoNameSection);
/* CONFIRM DUO */

const confirmDuoButton = document.createElement("button");

confirmDuoButton.type = "button";
confirmDuoButton.classList.add("story-next-button");
confirmDuoButton.innerHTML =
    'CONFIRM OUR DUO <span>→</span>';

review.appendChild(confirmDuoButton);

/* CONFIRM AND COMPLETE MISSION 03 */

confirmDuoButton.addEventListener("click", () => {
    console.log("CONFIRM BUTTON CLICKED");
    const duoName = duoNameInput.value.trim();

    if (!duoName) {
        alert("Please give your duo a name first!");
        duoNameInput.focus();
        return;
    }

    if (
        duoPlayerOneInventory.length !== 6 ||
        duoPlayerTwoInventory.length !== 6
    ) {
        alert("Both champions must have six items!");
        return;
    }

    const finalPanel = document.getElementById(
        "mission-03-final-completion"
    );

    if (!finalPanel) {
        console.error(
            "Mission 03 completion panel was not found in the HTML."
        );
        return;
    }

    localStorage.setItem("mission03DuoName", duoName);

    localStorage.setItem(
        "mission03Objective03Complete",
        "true"
    );

    localStorage.setItem(
        "mission03ObjectiveProgress",
        "3"
    );

    updateMission03Progress();
    completeMission("summoners-rift");

    document.querySelectorAll(
        "#page-mission-03 .mission-screen"
    ).forEach(screen => {
        screen.classList.remove("active");
    });
    console.log("OPENING COMPLETION PANEL", finalPanel);
    finalPanel.hidden = false;
    replayCompletionPanel(finalPanel);

    scrollToTop();

});


/* CLOSE PLAYER TWO REVIEW BUTTON HANDLER */

    });

    container.appendChild(reviewButton);

} // END PLAYER TWO ELSE BLOCK

} // END renderDuoInventory FUNCTION


/* MISSION 03 — RETURN TO OBJECTIVES */

document.querySelector(
    "[data-mission-03-back]"
)?.addEventListener("click", () => {

    document.getElementById(
        "mission-03-final-completion"
    ).hidden = true;

    document.querySelectorAll(
        "#page-mission-03 .mission-screen"
    ).forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(
        "mission-03-objectives-screen"
    ).classList.add("active");

    scrollToTop();

});


/* PLAYER INVENTORY SHORTCUTS */

function renderPlayerOneInventory() {
    renderDuoInventory("playerOne");
}

function renderPlayerTwoInventory() {
    renderDuoInventory("playerTwo");
}


/* OPEN INVENTORY BUILDER */

duoInventoryBegin?.addEventListener("click", async () => {

    const introduction = document.getElementById(
        "duo-inventory-introduction"
    );

    const configurator = document.getElementById(
        "duo-inventory-configurator"
    );

    if (!introduction || !configurator) return;

    try {

        await loadDuoInventoryItems();

        introduction.hidden = true;
        configurator.hidden = false;

        renderPlayerOneInventory();

document.getElementById(
    "duo-player-one-inventory"
).hidden = false;

document.getElementById(
    "duo-player-two-inventory"
).hidden = true;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {

        console.error("Could not load League items:", error);
        alert("Could not load the item catalogue. Please try again.");

    }

});
/* =========================================================
   INITIALIZE COLLECTION VISIBILITY
========================================================= */

updateSummonersKey();
updateArchivesBook();
updatePerfectDuo();
updateKeepsake();

/* =========================================================
   PORO HUNT — DISCOVERY SYSTEM
========================================================= */

const PORO_STORAGE_KEY = "theRiftFoundPoros";
const TOTAL_POROS = 6;

const poroCounter = document.getElementById("poro-hunt-counter");
const poroCount = document.getElementById("poro-hunt-count");
const poroCompletion = document.getElementById("poro-hunt-complete");

let foundPoros = [];

try {
    foundPoros = JSON.parse(
        localStorage.getItem(PORO_STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(foundPoros)) foundPoros = [];
} catch {
    foundPoros = [];
}

function updatePoroCounter() {
    const totalFound = foundPoros.length;

    if (poroCounter) {
        poroCounter.hidden = totalFound === 0;
    }

    if (poroCount) {
        poroCount.textContent = `${totalFound} / ${TOTAL_POROS} POROS FOUND`;
    }

    if (poroCompletion) {
    if (totalFound >= TOTAL_POROS && poroCompletion.hidden) {
        poroCompletion.hidden = false;

        setTimeout(() => {
            poroCompletion.hidden = true;
        }, 5200);
    } else if (totalFound < TOTAL_POROS) {
        poroCompletion.hidden = true;
    }
}

    document.querySelectorAll("[data-poro]").forEach(poro => {
        if (foundPoros.includes(poro.dataset.poro)) {
            poro.classList.add("poro-discovered");
        }
    });
}

document.addEventListener("click", event => {
    const poro = event.target.closest("[data-poro]");
if (!poro) return;

event.preventDefault();
event.stopPropagation();
event.stopImmediatePropagation();
    const poroId = poro.dataset.poro;

    if (foundPoros.includes(poroId)) return;

    foundPoros.push(poroId);

    localStorage.setItem(
        PORO_STORAGE_KEY,
        JSON.stringify(foundPoros)
    );

    poro.classList.add("poro-discovered", "poro-found-animation");

    const feedback = document.createElement("span");
    feedback.className = "poro-found-feedback";
    feedback.textContent = "Poro found!";

    poro.insertAdjacentElement("afterend", feedback);

    updatePoroCounter();

    setTimeout(() => {
        poro.classList.remove("poro-found-animation");
    }, 700);

    setTimeout(() => {
        feedback.remove();
    }, 2200);
});

updatePoroCounter();
