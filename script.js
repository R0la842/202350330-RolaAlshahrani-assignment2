 // Display a greeting based on the time of day
const hour = new Date().getHours();
const greeting = document.getElementById("greeting");

if (hour < 12) {
    greeting.textContent = "Good morning";
} else if (hour < 18) {
    greeting.textContent = "Good afternoon";
} else {
    greeting.textContent = "Good evening";
}


// Search projects by name
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const projects = document.querySelectorAll(".project");
const noResults = document.getElementById("noResults");

function searchProjects() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    let found = 0;

    projects.forEach(project => {
        const projectName = project.querySelector("h3").textContent.toLowerCase();

        if (projectName.includes(searchTerm)) {
            project.style.display = "";
            found++;
        } else {
            project.style.display = "none";
        }
    });

    noResults.hidden = found !== 0;
}

searchButton.addEventListener("click", searchProjects);

searchInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        searchProjects();
    }
});


// Switch between portfolio sections
const sectionButtons = document.querySelectorAll(".section-nav button");
const portfolioSections = document.querySelectorAll(".portfolio-section");

function showSection(sectionId) {
    portfolioSections.forEach(section => {
        section.classList.toggle("active", section.id === sectionId);
    });
}

sectionButtons.forEach(button => {
    button.addEventListener("click", function () {
        showSection(button.dataset.section);
    });
});

// Show About Me when the page first loads
showSection("about");

// Handle contact form submission
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const missingFields = [];
    if (!name ) {
        missingFields.push("Name");
    }
    if (!email) {
        missingFields.push("Email");
    } 
    else if (!/^\S+@\S+\.\S+$/.test(email)) {
        formFeedback.textContent = "Please enter a valid email address.";
        formFeedback.style.color = "red";
        return;
        }
    
    
    if (!message) {
        missingFields.push("Message");
    }   
    if (missingFields.length > 0) {
        formFeedback.textContent = "Please fill in the following required fields: " + missingFields.join(", ") + ".";
        formFeedback.style.color = "red";
        return;
    }
    formFeedback.textContent = "Thank you for your message, " + name + "! We will get back to you at " + email + ".";
    formFeedback.style.color = "green";
    contactForm.reset();
}

);