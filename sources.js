
const researchSources = {

    
    deportation: [
        {
            organization: "USCIS",

            title:
                "Naturalization Through Military Service",

            description:
                "Eligibility and application requirements for naturalization through military service.",

            url:
                "https://www.uscis.gov/military/naturalization-through-military-service"
        },

        {
            organization: "U.S. Navy",

            title:
                "Immigration Legal Guidance",

            description:
                "Information about military naturalization and immigration options for family members.",

            url:
                "https://jag.navy.mil/legal-services/rlso/immigration/"
        },

        {
            organization: "Reuters",

            title:
                "U.S. military deportation flights to Guatemala",

            description:
                "January 27, 2025 reporting on the use of military aircraft in deportation operations.",

            url:
                "https://www.reuters.com/world/americas/us-military-aircraft-with-deported-migrants-lands-guatemala-official-says-2025-01-27/"
        },

        {
            organization: "Human Rights Watch",

            title:
                "Immigration Detention at Fort Bliss",

            description:
                "July 15, 2026 report documenting detention population figures and allegations concerning conditions at Camp East Montana.",

            url:
                "https://www.hrw.org/report/2026/07/15/youre-only-getting-out-deported-or-dead/abusive-us-immigration-detention-at-ft"
        },

        {
            organization: "Associated Press",

            title:
                "Immigration enforcement and military families",

            description:
                "August 2026 investigation examining the detention of veterans and relatives of military service members.",

            url:
                "https://apnews.com/article/3337173bff1f06153738c217da52e846"
        }
    ],


    
seizures: [

    {
        organization: "U.S. Army",

        title:
            "Operation Just Cause: The Invasion of Panama, December 1989",

        description:
            "Historical background on the U.S. military intervention in Panama and the removal of Manuel Noriega.",

        url:
            "https://www.army.mil/article/14302/operation_just_cause_the_invasion_of_panama_december_1989"
    },

    {
        organization:
            "George H.W. Bush Presidential Library",

        title:
            "Letter to Congress on United States Military Action in Panama",

        description:
            "December 1989 primary source explaining the administration's stated objectives for the military intervention.",

        url:
            "https://www.bush41library.gov/digital-research-room/finding-aid/public-papers/letter-speaker-house-representatives-and-16"
    },

    {
        organization: "U.S. Department of State",

        title:
            "Background Notes: Panama",

        description:
            "Historical context on U.S.-Panama relations and the significance of the Panama Canal.",

        url:
            "https://1997-2001.state.gov/background_notes/panama_0100_bgn.html"
    },

    {
        organization: "Reuters",

        title:
            "Venezuela oil exports rise sharply in January under US control, data shows",

        description:
            "February 2, 2026 reporting on Venezuelan oil exports following the capture of Nicolás Maduro and changes in U.S. oil policy.",

        url:
            "https://www.reuters.com/business/energy/venezuelas-oil-exports-bounce-800000-bpd-january-under-us-control-shipping-data-2026-02-02/"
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
