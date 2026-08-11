/* =====================================================
   PROJECT DATA
===================================================== */

const projects = [
    {
        title: "Stampede Detection",
        category: "ai",
        icon: "👥",
        image: "images/proj-stampede.svg",
        description:
            "Real-time stampede detection system using CSRNet for crowd density estimation and OpenCV for video processing.",
        technologies: ["Python", "CSRNet", "OpenCV", "ML"],
        link:
            "https://github.com/Aparnal23/Stampede-Detection"
    },

    {
        title: "Standly Bot",
        category: "bot",
        icon: "🤖",
        image: "images/proj-standlybot.svg",
        description:
            "AI-powered bot that automates stand-up management, attendance tracking, work-hour monitoring, reminders and blocker management.",
        technologies: [
            "Azure",
            "PostgreSQL",
            "Node.js",
            "LLM"
        ],
        link:
            "https://github.com/Aparnal23/Standly-bot"
    },

    {
        title: "Employee Attrition Prediction",
        category: "ai",
        icon: "📊",
        image: "images/proj-attrition.svg",
        description:
            "Machine learning application that predicts employee attrition using a Random Forest model.",
        technologies: [
            "Python",
            "Pandas",
            "Scikit-learn",
            "Streamlit"
        ],
        link:
            "https://github.com/Aparnal23/Employee-attrition-prediction"
    },

    {
        title: "SEO Content Agent",
        category: "ai",
        icon: "🔎",
        image: "images/proj-seo.svg",
        description:
            "Multi-agent AI tool that generates keywords, plans content and creates SEO-optimized content.",
        technologies: [
            "Python",
            "Streamlit",
            "Gemini API",
            "JSON"
        ],
        link:
            "https://github.com/Aparnal23/seo-content-agent"
    },

    {
        title: "Activity Point Tracker",
        category: "web",
        icon: "🎓",
        image: "images/proj-activity.svg",
        description:
            "Web application for students to record activities, monitor earned points and track progress.",
        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "PostgreSQL",
            "Node.js"
        ],
        link:
            "https://github.com/Aparnal23/Actiivty-point-tracker"
    },

    {
        title: "RFID Book Tracking System",
        category: "web",
        icon: "📚",
        image: "images/proj-rfid.svg",
        description:
            "RFID-based system for real-time book monitoring, automated inventory updates and scalable data management.",
        technologies: [
            "RFID",
            "AWS",
            "HTML"
        ],
        link: "#contact",
        internal: true
    },

    {
        title: "Krishi Sakhi",
        category: "ai",
        icon: "🌱",
        image: "images/proj-krishi.svg",
        description:
            "Farmer-friendly application providing crop recommendations, weather updates and agricultural guidance.",
        technologies: [
            "Python",
            "Streamlit"
        ],
        link:
            "https://github.com/Aparna23/Krishi-Sakhi--A-farmer-friendly-application"
    }
];


/* =====================================================
   DOM ELEMENTS
===================================================== */

const projectContainer =
    document.getElementById("project-container");

const filterButtons =
    document.querySelectorAll(".filter-btn");


/* =====================================================
   RENDER PROJECTS
===================================================== */

const renderProjects = (projectList) => {

    projectContainer.innerHTML = "";

    projectList.forEach(
        ({ title, icon, image, description, technologies, link, internal }) => {

            const card = document.createElement("article");

            card.classList.add("project-card");

            /* Internal (in-page) links open in the same tab with no
               target="_blank"; external repo/demo links open in a
               new tab. */
            const linkAttrs = internal
                ? ""
                : `target="_blank" rel="noopener"`;

            const linkLabel = internal
                ? "Ask Me About This →"
                : "View Project →";

            card.innerHTML = `
                <div class="project-image">
                    <img src="${image}" alt="${title}" loading="lazy">
                </div>

                <div class="project-content">

                    <h3>${title}</h3>

                    <p>
                        ${description}
                    </p>

                    <div class="tags">
                        ${technologies
                            .map(
                                technology =>
                                    `<span>${technology}</span>`
                            )
                            .join("")}
                    </div>

                    <a
                        class="project-link"
                        href="${link}"
                        ${linkAttrs}>
                        ${linkLabel}
                    </a>

                </div>
            `;

            projectContainer.appendChild(card);
        }
    );
};


/* =====================================================
   INITIAL PROJECT RENDER
===================================================== */

renderProjects(projects);


/* =====================================================
   PROJECT FILTER
===================================================== */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter =
            button.dataset.filter;

        if (filter === "all") {

            renderProjects(projects);

        } else {

            const filteredProjects =
                projects.filter(
                    project =>
                        project.category === filter
                );

            renderProjects(filteredProjects);
        }
    });

});


/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const menuButton =
    document.getElementById("menu-btn");

const navLinks =
    document.getElementById("nav-links");


menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("show");

});


/* Close mobile menu after clicking a link */

document.querySelectorAll("#nav-links a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("show");

        });

    });


/* =====================================================
   DARK / LIGHT THEME
===================================================== */

const themeButton =
    document.getElementById("theme-btn");


/* Load saved theme */

const savedTheme =
    localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeButton.textContent = "☀️";

}


/* Change theme */

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const darkMode =
        document.body.classList.contains("dark");

    if (darkMode) {

        localStorage.setItem(
            "portfolio-theme",
            "dark"
        );

        themeButton.textContent = "☀️";

    } else {

        localStorage.setItem(
            "portfolio-theme",
            "light"
        );

        themeButton.textContent = "🌙";

    }

});


/* =====================================================
   SCROLL TO TOP BUTTON
===================================================== */

const scrollTopBtn =
    document.getElementById("scroll-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({ top: 0, behavior: "smooth" });

});

/* =====================================================
   CONTACT FORM
===================================================== */

const contactForm =
    document.getElementById("contact-form");

const nameInput =
    document.getElementById("name");

const emailInput =
    document.getElementById("email");

const messageInput =
    document.getElementById("message");


const nameError =
    document.getElementById("name-error");

const emailError =
    document.getElementById("email-error");

const messageError =
    document.getElementById("message-error");

const formSuccess =
    document.getElementById("form-success");


/* =====================================================
   REGULAR EXPRESSIONS
===================================================== */

const nameRegex =
    /^[A-Za-z ]{3,40}$/;

const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const messageRegex =
    /^.{10,500}$/s;


/* =====================================================
   FORM VALIDATION
===================================================== */

contactForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();

        let valid = true;

        /* Clear old messages */

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        formSuccess.textContent = "";


        /* Name validation */

        if (!nameRegex.test(nameInput.value.trim())) {

            nameError.textContent =
                "Enter a valid name (3–40 letters).";

            valid = false;
        }


        /* Email validation */

        if (!emailRegex.test(emailInput.value.trim())) {

            emailError.textContent =
                "Enter a valid email address.";

            valid = false;
        }


        /* Message validation */

        if (!messageRegex.test(messageInput.value.trim())) {

            messageError.textContent =
                "Message must contain at least 10 characters.";

            valid = false;
        }


        /* Successful validation */

        if (valid) {

            formSuccess.textContent =
                "Message validated successfully!";

            contactForm.reset();
        }

    }
);


/* =====================================================
   LIVE NAME VALIDATION
===================================================== */

nameInput.addEventListener("input", () => {

    if (
        nameInput.value.trim() !== "" &&
        !nameRegex.test(nameInput.value.trim())
    ) {

        nameError.textContent =
            "Name should contain only letters and spaces.";

    } else {

        nameError.textContent = "";

    }

});


/* =====================================================
   LIVE EMAIL VALIDATION
===================================================== */

emailInput.addEventListener("input", () => {

    if (
        emailInput.value.trim() !== "" &&
        !emailRegex.test(emailInput.value.trim())
    ) {

        emailError.textContent =
            "Enter a valid email.";

    } else {

        emailError.textContent = "";

    }

});


/* =====================================================
   LIVE MESSAGE VALIDATION
===================================================== */

messageInput.addEventListener("input", () => {

    if (
        messageInput.value.trim() !== "" &&
        !messageRegex.test(messageInput.value.trim())
    ) {

        messageError.textContent =
            "Message should contain at least 10 characters.";

    } else {

        messageError.textContent = "";

    }

});