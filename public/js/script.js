
// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const projectContainer = document.getElementById("project-container");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");


// =====================================
// 2. LOAD PROJECTS FROM BACKEND
// =====================================

async function loadProjects() {

    try {

        const response = await fetch("/api/projects");

        if (!response.ok) {
            throw new Error("Unable to load projects");
        }

        const projects = await response.json();

        projectContainer.innerHTML = "";

        if (projects.length === 0) {
            projectContainer.textContent = "Projects will be added soon.";
            return;
        }

        projects.forEach(project => {

            const card = document.createElement("div");
            card.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            card.appendChild(title);
            card.appendChild(description);

            projectContainer.appendChild(card);

        });

    } catch (error) {

        projectContainer.textContent =
            "Projects will be available soon.";

        console.error("Project loading error:", error);

    }
}


// =====================================
// 3. CONTACT FORM SUBMISSION
// =====================================

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {

        formStatus.textContent = "Please fill in all fields.";
        return;

    }

    const submitButton = contactForm.querySelector("button");

    submitButton.disabled = true;
    formStatus.textContent = "Sending your message...";

    try {

        const response = await fetch("/api/contact", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                message
            })

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Message submission failed");
        }

        formStatus.textContent = "Message sent successfully!";

        contactForm.reset();

    } catch (error) {

        formStatus.textContent =
            "Unable to send message. Please try again later.";

        console.error("Contact form error:", error);

    } finally {

        submitButton.disabled = false;

    }

});


// =====================================
// 4. LOAD PROJECTS WHEN PAGE OPENS
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    loadProjects();

});
