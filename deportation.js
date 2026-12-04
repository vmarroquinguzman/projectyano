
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
            title: "Understanding the promise",
            category: "Military enlistment",
            description: "What should individuals understand about the relationship between military enlistment and citizenship?",
            question: "Does military service automatically guarantee citizenship for you or your family?",
            icon: "✦"
        },
        {
            number: "02",
            label: "Military flights",
            title: "Military involvement in deportation",
            category: "Immigration enforcement",
            description: "Explore the involvement of military aircraft and personnel in immigration enforcement operations.",
            question: "What responsibilities could military personnel have in these operations?",
            icon: "✈"
        },
        {
            number: "03",
            label: "Fort Bliss",
            title: "Military detention facilities",
            category: "Immigration detention",
            description: "Examine the use of military facilities for immigrant detention and the concerns raised about detention conditions.",
            question: "How does the military's role extend beyond traditional combat operations?",
            icon: "▦"
        },
        {
            number: "04",
            label: "Military families",
            title: "The impact on families",
            category: "Veterans and families",
            description: "Explore how immigration enforcement can affect veterans and the families of military service members.",
            question: "What protections and limitations should military families understand?",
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

            <p id="timeline-description"></p>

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
