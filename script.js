let currentPage = 1;
const itemsPerPage = 1;

document.addEventListener("DOMContentLoaded", function () {

    document.addEventListener("DOMContentLoaded", () => {

    // NEXT BUTTON
    nextButton.addEventListener("click", () => {

        pageButtons[currentPage]
            .classList.remove("active");

        currentPage++;

        if (currentPage >= pageButtons.length) {
            currentPage = 0;
        }

        pageButtons[currentPage]
            .classList.add("active");

    });

    // PREV BUTTON
    prevButton.addEventListener("click", () => {

        pageButtons[currentPage]
            .classList.remove("active");

        currentPage--;

        if (currentPage < 0) {
            currentPage = pageButtons.length - 1;
        }

        pageButtons[currentPage]
            .classList.add("active");

    });

});

    Promise.all([
        fetch("/tmsph_newsroom/data/news.json").then(res => res.json()),
        fetch("/tmsph_newsroom/data/authors.json").then(res => res.json())
    ])
    .then(([newsData, authorsData]) => {

        console.log("✅ News Data Loaded:", newsData);
        console.log("✅ Authors Data Loaded:", authorsData);

        // FEATURED SECTION
        renderFeatured(newsData, authorsData);

    })
    .catch(error => console.error("❌ Error loading JSON files:", error));

});


/* =========================
   FEATURED SECTION
========================= */
function renderFeatured(newsData, authorsData) {

    const featuredBox = document.getElementById("featured-box");

    if (!featuredBox || !newsData.length) return;

    featuredBox.innerHTML = "";

    const featuredItems = newsData.slice(0, 4);

    featuredItems.forEach(item => {

        const author = authorsData.find(
            a => a.id === item.author_id
        );

        featuredBox.innerHTML += `

            <div class="featured-mini-card">

                <div class="featured-author">

                    <strong>
                        ${author ? author.name : "Unknown Author"}
                    </strong>

                    <span>
                        ${author?.role || ""}
                    </span>

                </div>

                <h3 class="featured-title">
                    ${item.title}
                </h3>

                <a 
                    href="/tmsph_newsroom/article/article.html?id=${item.id}"
                >
                    READ ARTICLE →
                </a>

            </div>

        `;
    });
}

document.addEventListener("DOMContentLoaded", () => {

    const pages = document.querySelectorAll(".page");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");

    let currentPage = 0;

    // UPDATE ACTIVE PAGE
    function updatePagination() {

        pages.forEach((btn) => {
            btn.classList.remove("active");
        });

        pages[currentPage].classList.add("active");
    }

    // PAGE NUMBER CLICK
    pages.forEach((btn, index) => {

        btn.addEventListener("click", () => {

            currentPage = index;

            updatePagination();
        });
    });

    // NEXT BUTTON
    nextBtn.addEventListener("click", () => {

        if (currentPage < pages.length - 1) {

            currentPage++;

            updatePagination();
        }
    });

    // PREV BUTTON
    prevBtn.addEventListener("click", () => {

        if (currentPage > 0) {

            currentPage--;

            updatePagination();
        }
    });

    // INITIAL STATE
    updatePagination();

});