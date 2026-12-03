
const researchSources = {

    deportation: [

        {
            organization: "USCIS",

            title:
                "Naturalization Through Military Service",

            description:
                "Information about eligibility and requirements for citizenship through military service.",

            url:
                "https://www.uscis.gov/military/naturalization-through-military-service"
        }

    ],

    seizures: [

        {
            organization:
                "U.S. Army Center of Military History",

            title:
                "Operation Just Cause",

            description:
                "Historical documentation of the U.S. military intervention in Panama in December 1989.",

            url:
                "https://history.army.mil/Publications/Publications-Catalog/Operation-JUST-CAUSE/"
        }

    ],

    strikes: [

        {
            organization: "Airwars",

            title: "U.S. Forces in Somalia",

            description:
                "Documentation of military air operations and reported civilian harm in Somalia.",

            url:
                "https://airwars.org/conflicts/us-forces-in-somalia/"
        }

    ],

    invasions: [

        {
            organization: "Reuters",

            title:
                "Legal battles mount over National Guard deployments to U.S. cities",

            description:
                "October 24, 2025 reporting on domestic military deployments and related legal challenges.",

            url:
                "https://www.reuters.com/world/us/legal-battles-mount-over-trumps-national-guard-deployments-us-cities-2025-10-24/"
        }

    ]

};


function initializeResearchSources() {

    Object.entries(researchSources).forEach(
        ([id, sources]) => {

            const section = document.getElementById(id);

            if (!section) return;

            const interactive = section.querySelector(
                ".interactive"
            );

            if (!interactive) return;

            const details =
                document.createElement("details");

            details.className = "research-details";

            const sourceCards = sources.map(source => {

                return `

                    <article class="research-source">

                        <span class="source-organization">
                            ${source.organization}
                        </span>

                        <h4>${source.title}</h4>

                        <p>${source.description}</p>

                        <a href="${source.url}"
                           target="_blank"
                           rel="noopener noreferrer">

                            Read original source ↗

                        </a>

                    </article>

                `;

            }).join("");

            details.innerHTML = `

                <summary>

                    Research and sources

                    <span class="source-count">
                        ${sources.length}
                    </span>

                </summary>

                <div class="research-content">

                    <p class="research-intro">

                        Explore the materials supporting
                        this section and learn more about
                        the topic.

                    </p>

                    ${sourceCards}

                </div>

            `;

            interactive.appendChild(details);

        }
    );

}

initializeResearchSources();
