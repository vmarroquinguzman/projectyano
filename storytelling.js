
function initializeStorytelling() {

    // ==============================
    // SCROLL-TRIGGERED ANIMATIONS
    // ==============================

    const revealElements = document.querySelectorAll(`
        .reveal,
        #explore > .eyebrow,
        #explore > h2,
        #explore > .lead,
        .topic-grid,
        .topic-section .eyebrow,
        .topic-section h2,
        .topic-section .lead,
        .detail-grid,
        .resources h2,
        .resources .lead,
        .resource-grid
    `);

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion && "IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "is-visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );
                    }
                });

            },
            {
                threshold: 0.05
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal-ready");

            revealObserver.observe(element);
        });
    }

    // ==============================
    // STORY TRANSITIONS
    // ==============================

    const transitions = [
        {
            before: "deportation",
            number: "01",
            color: "#426e34",
            label: "DEPORTATION",
            text: "How does military service intersect with immigration?"
        },
        {
            before: "seizures",
            number: "02",
            color: "#315a92",
            label: "SEIZURES",
            text: "How does military power affect control over land and resources?"
        },
        {
            before: "strikes",
            number: "03",
            color: "#a93e17",
            label: "STRIKES",
            text: "What are the consequences of military operations overseas?"
        },
        {
            before: "invasions",
            number: "04",
            color: "#74368c",
            label: "U.S. INVASIONS",
            text: "What happens when military operations take place at home?"
        }
    ];

    transitions.forEach(item => {

        const section = document.getElementById(
            item.before
        );

        if (!section) return;

        const transition = document.createElement("div");

        transition.className = "story-transition";

        transition.style.setProperty(
            "--transition-color",
            item.color
        );

        transition.innerHTML = `
            <div class="transition-inner">

                <div class="transition-number"
                     aria-hidden="true">
                    ${item.number}
                </div>

                <div class="transition-text">

                    <p class="transition-label">
                        ${item.label}
                    </p>

                    <h2>${item.text}</h2>

                </div>

            </div>
        `;

        section.before(transition);
    });

    // ==============================
    // FLOATING TOPIC NAVIGATION
    // ==============================

    const navigation = document.createElement("nav");

    navigation.className = "topic-navigation";

    navigation.setAttribute(
        "aria-label",
        "Topic navigation"
    );

    navigation.innerHTML = `
        <a href="#deportation"
           data-topic="deportation"
           style="--nav-color: #426e34">

            <span class="nav-dot"></span>
            <span class="nav-label">Deportation</span>

        </a>

        <a href="#seizures"
           data-topic="seizures"
           style="--nav-color: #315a92">

            <span class="nav-dot"></span>
            <span class="nav-label">Seizures</span>

        </a>

        <a href="#strikes"
           data-topic="strikes"
           style="--nav-color: #a93e17">

            <span class="nav-dot"></span>
            <span class="nav-label">Strikes</span>

        </a>

        <a href="#invasions"
           data-topic="invasions"
           style="--nav-color: #74368c">

            <span class="nav-dot"></span>
            <span class="nav-label">U.S. Invasions</span>

        </a>
    `;

    document.body.appendChild(navigation);

    const topicSections = Array.from(
        document.querySelectorAll(".topic-section")
    );

    const navigationLinks = navigation.querySelectorAll(
        "a"
    );

    function updateTopicNavigation() {

        const viewportCenter =
            window.innerHeight * 0.45;

        let activeSection = null;

        topicSections.forEach(section => {

            const rect =
                section.getBoundingClientRect();

            if (
                rect.top <= viewportCenter &&
                rect.bottom >= viewportCenter
            ) {
                activeSection = section.id;
            }
        });

        navigation.classList.toggle(
            "nav-visible",
            activeSection !== null
        );

        navigationLinks.forEach(link => {

            const active =
                link.dataset.topic === activeSection;

            link.classList.toggle(
                "nav-active",
                active
            );

            if (active) {
                link.setAttribute(
                    "aria-current",
                    "location"
                );
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    let ticking = false;

    window.addEventListener("scroll", () => {

        if (!ticking) {

            window.requestAnimationFrame(() => {

                updateTopicNavigation();

                ticking = false;
            });

            ticking = true;
        }

    }, { passive: true });

    window.addEventListener(
        "resize",
        updateTopicNavigation
    );

    updateTopicNavigation();
}

initializeStorytelling();


/* =================================
   CLOSING MESSAGE ANIMATION
   ================================= */

const closingSection = document.querySelector(
    ".closing-section"
);

const closingReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (
    closingSection &&
    !closingReducedMotion &&
    "IntersectionObserver" in window
) {

    closingSection.classList.add("closing-animate");

    const closingObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "closing-visible"
                    );

                    closingObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.25
        }
    );

    closingObserver.observe(closingSection);

}

