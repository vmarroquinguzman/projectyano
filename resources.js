
const careerResources = [

    {
        title: "College Financial Aid Resources Directory",
        categories: ["education", "financial"],
        label: "Project YANO",
        icon: "🎓",

        description:
            "Explore national and California-specific resources for funding your college education.",

        link: "https://projectyano.org/tags/non-military-alternatives"
    },

    {
        title: "Alternative Training and Job Placement Directory",
        categories: ["career", "education"],
        label: "Project YANO",
        icon: "💼",

        description:
            "Discover employment training and job placement programs for young people in San Diego County.",

        link: "https://projectyano.org/resources/alternative-training-and-job-placement-resource-directory"
    },

    {
        title: "Counseling Students on the Military",
        categories: ["education"],
        label: "Project YANO",
        icon: "🧭",

        description:
            "A guide for school counselors and educators on how to talk with students who are considering joining the military.",

        link: "https://projectyano.org/resources/counseling-students-on-the-military"
    },

    {
        title: "California Conservation Corps",
        categories: ["career", "community"],
        label: "California",
        icon: "🌱",

        description:
            "Explore workforce development opportunities through environmental conservation, public service, and hands-on training.",

        link: "https://ccc.ca.gov/"
    },

    {
        title: "Federal Student Aid",
        categories: ["education", "financial"],
        label: "Nationwide",
        icon: "💰",

        description:
            "Learn about federal grants, work-study opportunities, student loans, and applying for financial assistance.",

        link: "https://studentaid.gov/"
    },

    {
        title: "California Community Colleges",
        categories: ["education", "career"],
        label: "California",
        icon: "📚",

        description:
            "Explore educational pathways, associate degrees, career certificates, and transfer opportunities.",

        link: "https://www.cccco.edu/"
    },

    {
        title: "California Employment Development Department",
        categories: ["career"],
        label: "California",
        icon: "🛠️",

        description:
            "Find employment information, workforce resources, and opportunities to develop career skills.",

        link: "https://edd.ca.gov/"
    },

    {
        title: "Volunteer with Project YANO",
        categories: ["community"],
        label: "San Diego County",
        icon: "🤝",

        description:
            "Explore ways to contribute to community education, youth outreach, and social change.",

        link: "https://projectyano.org/volunteer"
    }

];


// =================================
// RESOURCE FILTERING
// =================================

function initializeResources() {

    const results = document.querySelector(
        "#resource-results"
    );

    const count = document.querySelector(
        "#resource-count"
    );

    const buttons = document.querySelectorAll(
        ".filter-btn"
    );

    if (!results || !count) return;

    const categoryNames = {

        education: "Education",
        financial: "Financial aid",
        career: "Career training",
        community: "Community service"

    };


    function renderResources(filter = "all") {

        const filtered = careerResources.filter(resource => {

            return filter === "all" ||
                resource.categories.includes(filter);

        });

        count.textContent =
            `${filtered.length} resources found`;

        results.innerHTML = "";

        filtered.forEach((resource, index) => {

            const card = document.createElement("article");

            card.className = "career-card";

            card.style.animationDelay =
                `${index * 60}ms`;

            const tags = resource.categories.map(category => {

                return `
                    <span class="career-tag">
                        ${categoryNames[category]}
                    </span>
                `;

            }).join("");

            card.innerHTML = `

                <div class="career-card-top">

                    <div class="career-icon"
                         aria-hidden="true">

                        ${resource.icon}

                    </div>

                    <span class="career-location">
                        ${resource.label}
                    </span>

                </div>

                <div class="career-tags">
                    ${tags}
                </div>

                <h3>${resource.title}</h3>

                <p>${resource.description}</p>

                <a href="${resource.link}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="career-link">

                    Explore resource
                    <span aria-hidden="true">↗</span>

                </a>

            `;

            results.appendChild(card);

        });
    }


    buttons.forEach(button => {

        button.addEventListener("click", () => {

            buttons.forEach(item => {

                item.classList.remove("active");

                item.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });

            button.classList.add("active");

            button.setAttribute(
                "aria-pressed",
                "true"
            );

            renderResources(
                button.dataset.filter
            );

        });

    });

    renderResources();

}

initializeResources();
