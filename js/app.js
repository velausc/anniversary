
/* =========================================================
   THE RIFT — CLIENT NAVIGATION
========================================================= */

const pageButtons = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".client-page");
const topLinks = document.querySelectorAll(".top-link");
const secondaryLinks = document.querySelectorAll(".secondary-link");

function openPage(pageName) {
    const targetPage = document.getElementById(`page-${pageName}`);

    if (!targetPage) return;

    pages.forEach(page => page.classList.remove("active"));
    targetPage.classList.add("active");

    topLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.page === pageName);
    });

    secondaryLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.page === pageName);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

pageButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (button.classList.contains("locked")) return;
        openPage(button.dataset.page);
    });
});

topLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        openPage(link.dataset.page);
    });
});

secondaryLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const page = link.dataset.page;

        if (page === "event") {
            openPage("home");
            document.querySelector(".event-feature")?.scrollIntoView({
                behavior: "smooth"
            });
        } else {
            openPage(page);
        }
    });
});


