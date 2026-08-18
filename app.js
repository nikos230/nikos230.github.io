document.addEventListener("DOMContentLoaded", () => {
    const sections = [
        "education",
        "experience",
        "skills",
        "languages",
        "projects",
        "publications",
        "distinctions"
    ];

    sections.forEach(section => {
        fetch(`content/${section}.md`)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Could not fetch ${section}.md`);
                }
                return response.text();
            })
            .then(markdown => {
                const htmlContent = marked.parse(markdown);
                document.getElementById(`${section}-content`).innerHTML = htmlContent;
            })
            .catch(error => {
                console.error(error);
                document.getElementById(`${section}-content`).innerHTML = `<p style="color:red;">Failed to load content.</p>`;
            });
    });
});