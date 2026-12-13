
function showPage(pageId, clickedTab) {

    let pages = document.querySelectorAll(".page");
    let currentPage = document.querySelector(".page.active");

    // If already on this page, do nothing
    if (currentPage && currentPage.id === pageId) {
        return;
    }

    // Fade out the current page
    if (currentPage) {

        currentPage.classList.add("fade-out");

        setTimeout(function() {

            currentPage.style.display = "none";
            currentPage.classList.remove("active");
            currentPage.classList.remove("fade-out");

            // Show the new page
            let newPage = document.getElementById(pageId);

            if (!newPage) {
                return;
            }

            newPage.style.display = "flex";
            newPage.classList.add("active");
            newPage.classList.add("fade-in");

            // Update sidebar buttons
            let tabs = document.querySelectorAll(".tab");

            for (let i = 0; i < tabs.length; i++) {
                tabs[i].classList.remove("active");
            }

            if (clickedTab) {
                clickedTab.classList.add("active");
            } else {
                for (let i = 0; i < tabs.length; i++) {

                    let tabAction = tabs[i].getAttribute("onclick");

                    if (tabAction && tabAction.includes(pageId)) {
                        tabs[i].classList.add("active");
                    }
                }
            }

            // Remove fade-in class after animation
            setTimeout(function() {
                newPage.classList.remove("fade-in");
            }, 500);

        }, 600);
    }
}
