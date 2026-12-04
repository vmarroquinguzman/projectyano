
function createDeportationTimeline() {

    const section = document.querySelector("#deportation");

    if (!section) return;

    const interactive = section.querySelector(".interactive");
    const tabs = section.querySelector(".tabs");
    const buttons = tabs.querySelectorAll("button");
        
    const events = [
    {
        number: "01",
        label: "Citizenship",
        title: "Military service and citizenship",
        category: "Military enlistment",

        statistic: "Not automatic",

        statLabel:
            "Enlistment does not guarantee citizenship.",

        description:
            "Eligible service members may qualify for expedited naturalization, but they must still meet applicable legal requirements. Immigration benefits for relatives involve separate eligibility requirements and are not guaranteed by military service.",

        question:
            "What immigration benefits are you eligible for, and what requirements must you meet?",

        sourceName:
            "U.S. Navy — Immigration Legal Guidance",

        sourceURL:
            "https://jag.navy.mil/legal-services/rlso/immigration/",

        icon: "✦"
    },

    {
        number: "02",
        label: "Military flights",
        title: "Military involvement in deportation",
        category: "Immigration enforcement",

        statistic: "January 2025",

        statLabel:
            "Military deportation flights to Guatemala.",

        description:
            "In January 2025, U.S. military aircraft began supporting deportation operations under the Trump administration, including flights to Guatemala. These operations illustrate how military resources can be used to support civilian immigration enforcement.",

        question:
            "What responsibilities can military personnel have outside traditional combat roles?",

        sourceName:
            "Reuters — January 27, 2025",

        sourceURL:
            "https://www.reuters.com/world/americas/us-military-aircraft-with-deported-migrants-lands-guatemala-official-says-2025-01-27/",

        icon: "✈"
    },

    {
        number: "03",
        label: "Fort Bliss",
        title: "Military detention facilities",
        category: "Immigration detention",

        statistic: "Nearly 3,000",

        statLabel:
            "People detained by the end of September 2025.",

        description:
            "Camp East Montana, located at Fort Bliss in Texas, began receiving detainees in August 2025. By the end of September, nearly 3,000 people were held there. Human Rights Watch later documented allegations of mistreatment and inadequate medical care at the facility.",

        question:
            "What responsibilities do government agencies have toward people in detention?",

        sourceName:
            "Human Rights Watch — July 15, 2026",

        sourceURL:
            "https://www.hrw.org/report/2026/07/15/youre-only-getting-out-deported-or-dead/abusive-us-immigration-detention-at-ft",

        icon: "▦"
    },

    {
        number: "04",
        label: "Military families",
        title: "The impact on veterans and families",
        category: "Veterans and families",

        statistic: "125 veterans",

        statLabel:
            "Detained between January 20, 2025, and January 26, 2026.",

        description:
            "According to DHS figures reported by the Associated Press, immigration authorities detained 125 military veterans and arrested more than 150 immediate family members of former service members during this period. Military service does not automatically exempt individuals or their relatives from immigration enforcement.",

        question:
            "What immigration protections are available to veterans and their relatives, and what are their limitations?",

        sourceName:
            "Associated Press — August 2026",

        sourceURL:
            "https://apnews.com/article/3337173bff1f06153738c217da52e846",

        icon: "◎"
    }
];


    let currentIndex = 0;

    // Create timeline container

    const container = document.createElement("div");

    container.id = "deportation-timeline";

    container.innerHTML = `
        <div class="timeline-header">
            <span class="timeline-eyebrow">
                EXPLORE THE CONNECTION
            </span>

            <h3>Military service and immigration</h3>

            <p>
                Select a topic to explore the relationship.
            </p>
        </div>

        <div class="timeline-track">
            <div class="timeline-line"></div>
            <div class="timeline-progress"></div>
            <div class="timeline-events"></div>
        </div>

        <div class="timeline-content" aria-live="polite">

            <div class="timeline-content-top">

                <span id="timeline-category"></span>

                <span id="timeline-counter"></span>

            </div>

            <div id="timeline-icon"></div>

            <h3 id="timeline-title"></h3>

            <div class="timeline-stat-block">

                <strong id="timeline-statistic"></strong>

                <p id="timeline-stat-label"></p>

            </div>

            <p id="timeline-description"></p>

            <a id="timeline-source"
                target="_blank"
                rel="noopener noreferrer">
            </a>

            <div class="timeline-question">
                <span>THINK ABOUT IT</span>
                <p id="timeline-question"></p>
            </div>

        </div>

        <div class="timeline-navigation">

            <button id="timeline-prev" type="button">
                ← Previous
            </button>

            <button id="timeline-next" type="button">
                Next →
            </button>

        </div>
    `;

    interactive.insertBefore(container, tabs);

    // Key takeaway

    const takeaway = document.createElement("div");

    takeaway.className = "topic-takeaway";

    takeaway.innerHTML = `
        <span class="takeaway-label">
            KEY TAKEAWAY
        </span>

        <h3>Understand the requirements.</h3>

        <p>
            Military service may provide immigration benefits
            for eligible individuals, but citizenship and
            protections for relatives are not automatic.
            Understand the eligibility requirements,
            responsibilities, and limitations before
            making a commitment.
        </p>
    `;

    container.after(takeaway);

    // Create timeline markers

    const eventsContainer = container.querySelector(
        ".timeline-events"
    );

    events.forEach((item, index) => {

        const button = document.createElement("button");

        button.className = "timeline-event";
        button.type = "button";

        button.innerHTML = `
            <span class="timeline-dot">
                ${item.number}
            </span>

            <span class="timeline-label">
                ${item.label}
            </span>
        `;

        button.addEventListener("click", () => {
            selectEvent(index);
        });

        eventsContainer.appendChild(button);
    });

    const eventButtons = container.querySelectorAll(
        ".timeline-event"
    );

    // Update timeline

    function updateTimeline(index) {

        currentIndex = index;

        const event = events[index];

        container.querySelector(
            "#timeline-category"
        ).textContent = event.category;

        container.querySelector(
            "#timeline-counter"
        ).textContent = `${index + 1} / ${events.length}`;

        container.querySelector(
            "#timeline-icon"
        ).textContent = event.icon;

        container.querySelector(
            "#timeline-title"
        ).textContent = event.title;

        container.querySelector(
            "#timeline-description"
        ).textContent = event.description;

        // Update highlighted statistic

        container.querySelector(
            "#timeline-statistic"
        ).textContent = event.statistic;

        container.querySelector(
            "#timeline-stat-label"
        ).textContent = event.statLabel;


        // Update the source link

        const sourceLink = container.querySelector(
            "#timeline-source"
        );

        sourceLink.textContent = event.sourceName + " ↗";

        sourceLink.href = event.sourceURL;

        container.querySelector(
            "#timeline-question"
        ).textContent = event.question;

        // Update selected markers

        eventButtons.forEach((button, i) => {

            button.classList.toggle(
                "active",
                i === index
            );

            button.classList.toggle(
                "completed",
                i < index
            );

            button.setAttribute(
                "aria-pressed",
                String(i === index)
            );
        });

        // Animate progress line

        const progress =
            index / (events.length - 1) * 75;

        container.querySelector(
            ".timeline-progress"
        ).style.width = `${progress}%`;

        // Update navigation buttons

        container.querySelector(
            "#timeline-prev"
        ).disabled = index === 0;

        container.querySelector(
            "#timeline-next"
        ).disabled = index === events.length - 1;

        // Animate changing content

        const content = container.querySelector(
            ".timeline-content"
        );

        content.classList.remove("timeline-enter");

        void content.offsetWidth;

        content.classList.add("timeline-enter");
    }

    function selectEvent(index) {

        if (index < 0 || index >= events.length) {
            return;
        }

        if (buttons[index]) {
            buttons[index].click();
        } else {
            updateTimeline(index);
        }
    }

    // Connect original topic buttons

    buttons.forEach((button, index) => {

        button.addEventListener("click", () => {
            updateTimeline(index);
        });
    });

    // Previous and next navigation

    container.querySelector("#timeline-prev")
        .addEventListener("click", () => {
            selectEvent(currentIndex - 1);
        });

    container.querySelector("#timeline-next")
        .addEventListener("click", () => {
            selectEvent(currentIndex + 1);
        });

    // Hide original tabs and panel
    // since the new timeline replaces them

    tabs.hidden = true;

    const panel = section.querySelector(".panel");

    if (panel) {
        panel.hidden = true;
    }

    // Initialize timeline

    updateTimeline(0);
}

createDeportationTimeline();
