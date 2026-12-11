
function showPage(pageId, clickedTab) {

    // Hide all pages
    let pages = document.querySelectorAll(".page");

    for (let i = 0; i < pages.length; i++) {
        pages[i].style.display = "none";
    }

    // Show the selected page
    let page = document.getElementById(pageId);

    if (page) {
        page.style.display = "flex";
    }

    // Update sidebar buttons
    let tabs = document.querySelectorAll(".tab");

    for (let i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove("active");
    }

    // Highlight the selected tab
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
