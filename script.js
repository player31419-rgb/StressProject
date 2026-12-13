function showPage(pageId, clickedTab) {

    let pages = document.querySelectorAll(".page");

    // Hide all pages
    for (let i = 0; i < pages.length; i++) {
        pages[i].style.display = "none";
        pages[i].classList.remove("fade-in");
    }

    // Show the selected page
    let page = document.getElementById(pageId);

    if (page) {
        page.style.display = "flex";

        // Restart the fade animation
        void page.offsetWidth;
        page.classList.add("fade-in");
    }

    // Update sidebar buttons
    let tabs = document.querySelectorAll(".tab");

    for (let i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove("active");
    }

    if (clickedTab) {
        clickedTab.classList.add("active");
    } else {
        for (let i = 0; i < tabs.length; i++) {
            if (tabs[i].getAttribute("onclick").includes(pageId)) {
                tabs[i].classList.add("active");
            }
        }
    }
}
