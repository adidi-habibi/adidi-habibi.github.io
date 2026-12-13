 
const themeButton = document.getElementById("theme-toggle");

function updateThemeButton() {
    themeButton.textContent =
        document.body.classList.contains("light") ? "☾" : "☀";
}

try {
    if (localStorage.getItem("theme") === "light") {
        document.body.classList.add("light");
    }
} catch (error) {
    console.warn("Theme storage unavailable.");
}

updateThemeButton();

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light");

    try {
        localStorage.setItem(
            "theme",
            document.body.classList.contains("light") ? "light" : "dark"
        );
    } catch (error) {
        console.warn("Theme preference could not be saved.");
    }

    updateThemeButton();
});

const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");

filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        projects.forEach(project => {
            project.hidden =
                category !== "all" &&
                project.dataset.category !== category;
        });
    });
});

document.querySelectorAll(".project img").forEach(image => {
    const hideMissingImage = () => {
        image.hidden = true;
    };

    image.addEventListener("error", hideMissingImage);

    if (image.complete && image.naturalWidth === 0) {
        hideMissingImage();
    }
});

document.getElementById("year").textContent =
    new Date().getFullYear();

fetch("assets/resume.pdf", { method: "HEAD" })
    .then(response => {
        if (response.ok) {
            document.getElementById("resume-link").hidden = false;
        }
    })
    .catch(() => {});
