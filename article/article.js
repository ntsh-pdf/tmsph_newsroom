document.addEventListener("DOMContentLoaded", () => {

    // GET ARTICLE ID FROM URL
    const params = new URLSearchParams(window.location.search);

    const articleId = params.get("id");

    Promise.all([
        fetch("../data/news.json").then(res => res.json()),
        fetch("../data/authors.json").then(res => res.json())
    ])
    .then(([newsData, authorsData]) => {

        // FIND ARTICLE
        const article = newsData.find(
            item => item.id == articleId
        );

        if (!article) return;

        // FIND AUTHOR
        const author = authorsData.find(
            a => a.id === article.author_id
        );

        // IMAGE
        document.getElementById("article-image").src =
            "/tmsph_newsroom/images/" + article.image_url;

        // TITLE
        document.getElementById("article-title").textContent =
            article.title;

        // DATE
        document.getElementById("article-date").textContent =
            new Date(article.created_at)
            .toDateString();

        // AUTHOR
        document.getElementById("article-author").textContent =
            author?.name || "Unknown Author";

        // ROLE
        document.getElementById("article-role").textContent =
            author?.role || "";

        // BODY
        document.getElementById("article-body").textContent =
            article.body;

    })
    .catch(error => {
        console.error("Error loading article:", error);
    });

});