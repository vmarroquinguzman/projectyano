
function createStrikesChart() {

    const section = document.querySelector("#strikes");

    if (!section) return;

    const interactive = section.querySelector(".interactive");

    if (!interactive) return;

    // Verified data
    const data = [
    {
        year: "2024",
        strikes: 10,
        partial: false
    },
    {
        year: "2025",
        strikes: 124,
        partial: false
    },
    {
        year: "2026*",
        strikes: 68,
        partial: true
    }
];

    let runningTotal = 0;

    data.forEach(d => {
        runningTotal += d.strikes;
        d.cumulative = runningTotal;
    });

    // Create chart container
    const container = document.createElement("div");

    container.id = "strikes-chart";

    container.innerHTML = `
        <div class="strikes-stat">
            <span class="stat-number">12.4×</span>
            <p>
                As many reported airstrikes in Somalia
                in 2025 as in 2024.
            </p>
        </div>

        <h3>U.S. Airstrikes in Somalia</h3>

        <div class="chart-controls">
            <button id="annual-btn" class="selected">
                Annual strikes
            </button>

            <button id="cumulative-btn">
                Cumulative strikes
            </button>
        </div>

        <p class="strikes-instructions">
        Switch between annual strikes and cumulative
        totals to explore how reported U.S. air operations
        in Somalia have changed since 2024.
        </p>

        <div id="strikes-vis"></div>

        <div class="strikes-legend">

            <div class="strike-legend-item">
                <span class="legend-full-year"></span>
                Complete year
            </div>

            <div class="strike-legend-item">
                <span class="legend-partial-year"></span>
                Partial year
            </div>

        </div>

        <div id="strikes-tooltip" aria-live="polite">
            Hover, tap, or select a bar to explore the data.
        </div>

        <p class="chart-source">
            <strong>Understanding the data:</strong>

            The 2024 and 2025 figures represent completed
            years. The 2026 figure is a partial-year snapshot
            reported on June 22, 2026.

            Cumulative totals begin in 2024.
            These figures represent reported airstrikes,
            not the number of civilian casualties.

            <br><br>

            Sources:

            <a href="https://www.militarytimes.com/news/your-military/2026/04/02/us-carried-out-nearly-50-strikes-in-somalia-so-far-this-year/"
            target="_blank"
            rel="noopener noreferrer">
                Military Times — April 2, 2026
            </a>

            |

            <a href="https://www.stripes.com/theaters/africa/2026-06-22/africom-somalia-air-strikes-22042447.html"
            target="_blank"
            rel="noopener noreferrer">
                Stars and Stripes — June 22, 2026
            </a>

        </p>
    `;

    interactive.appendChild(container);


// =================================
// HUMAN IMPACT
// =================================

const humanImpact = document.createElement("div");

humanImpact.className = "strike-impact";

humanImpact.innerHTML = `

    <p class="eyebrow">BEYOND THE NUMBERS</p>

    <h3>What the numbers don't tell us.</h3>

    <p>
        A strike count alone cannot measure the
        effects of military operations on civilian
        communities.
    </p>

    <div class="impact-list">

        <article class="impact-item">

            <span class="impact-icon">◎</span>

            <div>
                <h4>Civilian communities</h4>

                <p>
                    Injuries, displacement,
                    and loss of life.
                </p>
            </div>

        </article>

        <article class="impact-item">

            <span class="impact-icon">⌂</span>

            <div>
                <h4>Infrastructure</h4>

                <p>
                    Damage to homes, essential
                    services, and public facilities.
                </p>
            </div>

        </article>

        <article class="impact-item">

            <span class="impact-icon">⚖</span>

            <div>
                <h4>Accountability</h4>

                <p>
                    Investigations, civilian protection,
                    and international humanitarian law.
                </p>
            </div>

        </article>

    </div>

    <a href="https://airwars.org/conflicts/us-forces-in-somalia/"
       target="_blank"
       rel="noopener noreferrer">

        Explore civilian harm reporting from Airwars ↗

    </a>

`;

container.after(humanImpact);

// =================================
// KEY TAKEAWAY
// =================================

const takeaway = document.createElement("div");

takeaway.className = "topic-takeaway";

takeaway.innerHTML = `

    <span class="takeaway-label">
        KEY TAKEAWAY
    </span>

    <h3>Look beyond the statistics.</h3>

    <p>
        Understanding military operations means
        considering both their stated objectives and
        their consequences for the communities affected.
        Before making a commitment, consider the
        responsibilities and decisions that may be
        associated with military service.
    </p>

`;

humanImpact.after(takeaway);


    const width = 650;
    const height = 420;

    const margin = {
        top: 35,
        right: 25,
        bottom: 50,
        left: 55
    };

    const svg = d3.select("#strikes-vis")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("role", "group")
        .attr("aria-label", "U.S. airstrikes in Somalia");

    // Pattern for partial-year data

    const pattern = svg.append("defs")
        .append("pattern")
        .attr("id", "partial-year-pattern")
        .attr("patternUnits", "userSpaceOnUse")
        .attr("width", 8)
        .attr("height", 8)
        .attr("patternTransform", "rotate(45)");

    pattern.append("rect")
        .attr("width", 8)
        .attr("height", 8)
        .attr("fill", "#f1d8c6");

    pattern.append("line")
        .attr("x1", 0)
        .attr("y1", 0)
        .attr("x2", 0)
        .attr("y2", 8)
        .attr("stroke", "#a93e17")
        .attr("stroke-width", 2);

    const x = d3.scaleBand()
        .domain(data.map(d => d.year))
        .range([
            margin.left,
            width - margin.right
        ])
        .padding(0.4);

    const y = d3.scaleLinear()
        .range([
            height - margin.bottom,
            margin.top
        ]);

    // Create axes

    const xAxis = svg.append("g")
        .attr("class", "strikes-axis")
        .attr(
            "transform",
            `translate(0, ${height - margin.bottom})`
        )
        .call(d3.axisBottom(x));

    const yAxis = svg.append("g")
        .attr("class", "strikes-axis")
        .attr(
            "transform",
            `translate(${margin.left}, 0)`
        );

    const grid = svg.append("g")
        .attr("class", "strikes-grid")
        .attr(
            "transform",
            `translate(${margin.left}, 0)`
        );

    // Create bars

    const bars = svg.append("g")
        .selectAll("rect")
        .data(data)
        .join("rect")
        .attr("class", "strike-bar")
        .attr("x", d => x(d.year))
        .attr("width", x.bandwidth())
        .attr("rx", 4)
        .attr("fill", d =>
            d.partial
            ? "url(#partial-year-pattern)"
            : "#a93e17"
)
        .attr("tabindex", 0)
        .attr("y", height - margin.bottom)
        .attr("height", 0);

    // Create number labels

    const labels = svg.append("g")
        .selectAll("text")
        .data(data)
        .join("text")
        .attr("class", "strike-label")
        .attr(
            "x",
            d => x(d.year) + x.bandwidth() / 2
        )
        .attr("text-anchor", "middle");

    let currentMode = "strikes";

    function updateChart(mode) {

        currentMode = mode;

        const max = d3.max(data, d => d[mode]);

        y.domain([0, max * 1.15]).nice();

        yAxis.transition()
            .duration(500)
            .call(d3.axisLeft(y).ticks(5));

        grid.transition()
            .duration(500)
            .call(
                d3.axisLeft(y)
                    .ticks(5)
                    .tickSize(
                        -(width - margin.left - margin.right)
                    )
                    .tickFormat("")
            );

        bars.attr("aria-label", d =>
            `${d.year}: ${d[mode]} strikes`
        );

        bars.transition()
            .duration(650)
            .attr("y", d => y(d[mode]))
            .attr("height", d =>
                y(0) - y(d[mode])
            );

        labels.transition()
            .duration(650)
            .attr("y", d => y(d[mode]) - 12)
            .text(d => d[mode]);

        d3.select("#annual-btn")
            .classed("selected", mode === "strikes")
            .attr("aria-pressed", mode === "strikes");

        d3.select("#cumulative-btn")
            .classed("selected", mode === "cumulative")
            .attr("aria-pressed", mode === "cumulative");

        d3.select("#strikes-tooltip")
            .text("Hover, tap, or select a bar to explore the data.");
    }

    // Hover interactions

    function showTooltip(event, d) {

        d3.selectAll("#strikes-vis .strike-bar")
            .style("opacity", 0.4);

        d3.select(event.currentTarget)
            .style("opacity", 1);

        const explanation = d.partial
            ? currentMode === "strikes"
                ? "Partial-year count reported June 22, 2026."
                : "Running total from 2024 through the June 22, 2026 reporting date."

            : currentMode === "strikes"
                ? "Reported annual strike count."
                : "Running total beginning in 2024.";

        d3.select("#strikes-tooltip")
            .html(`
                <strong>
                    ${d.year}: ${d[currentMode]} strikes
                </strong>
                <br>
                ${explanation}
            `);
    }

    function hideTooltip() {

        d3.selectAll("#strikes-vis .strike-bar")
            .style("opacity", 1);

        d3.select("#strikes-tooltip")
            .text("Hover, tap, or select a bar to explore the data.");
    }

    bars
        .on("mouseenter focus click", showTooltip)
        .on("mouseleave blur", hideTooltip);

    // Button interactions

    d3.select("#annual-btn")
        .on("click", () => updateChart("strikes"));

    d3.select("#cumulative-btn")
        .on("click", () => updateChart("cumulative"));

    // Initial chart

    updateChart("strikes");
}

createStrikesChart();

// =================================
// COUNTRY-SPECIFIC STRIKES CONTENT
// =================================

function initializeStrikeCountries() {

    const section = document.querySelector("#strikes");

    if (!section) return;

    const interactive = section.querySelector(".interactive");
    const somaliaChart = section.querySelector("#strikes-chart");
    const buttons = section.querySelectorAll(".tabs button");

    if (!interactive || !somaliaChart) return;


    // Create Yemen visualization

    const yemenChart = document.createElement("div");

    yemenChart.id = "yemen-chart";
    yemenChart.hidden = true;

    yemenChart.innerHTML = `

        <h3>U.S. Military Strikes in Yemen</h3>

        <div class="yemen-stats">

            <div class="yemen-stat">

                <strong>339</strong>

                <span>Documented U.S. strikes</span>

            </div>

            <div class="yemen-stat">

                <strong>53</strong>

                <span>Days of operations</span>

            </div>

        </div>

        <p>
            Operation Rough Rider took place between
            March 15 and May 6, 2025.
        </p>

        <div id="yemen-vis"></div>

        <p class="chart-source">

            This figure represents documented U.S.
            strikes during a specific campaign,
            not an annual total. The dataset includes
            air and naval strikes.

            <br><br>

            Source:

            <a href="https://yemendataproject.org/"
               target="_blank"
               rel="noopener noreferrer">

                Yemen Data Project ↗

            </a>

        </p>

    `;

    somaliaChart.after(yemenChart);


    // Create Evidence panel

    const evidencePanel = document.createElement("div");

    evidencePanel.id = "strikes-evidence";
    evidencePanel.hidden = true;

    evidencePanel.innerHTML = `

        <h3>Understanding the evidence</h3>

        <p>
            Different organizations use different
            definitions and methods when documenting
            military operations.
        </p>

        <div class="evidence-item">

            <h4>Military reporting</h4>

            <p>
                Official military reports provide
                information on reported operations
                and their stated objectives.
            </p>

            <a href="https://www.africom.mil/what-we-do/strikes"
               target="_blank"
               rel="noopener noreferrer">

                Explore AFRICOM reporting ↗

            </a>

        </div>

        <div class="evidence-item">

            <h4>Independent monitoring</h4>

            <p>
                Independent organizations document
                military operations and investigate
                allegations of civilian harm.
            </p>

            <a href="https://airwars.org/conflicts/us-forces-in-yemen/"
               target="_blank"
               rel="noopener noreferrer">

                Explore Airwars reporting ↗

            </a>

        </div>

        <div class="evidence-item">

            <h4>Data limitations</h4>

            <p>
                The Somalia and Yemen datasets cover
                different time periods and use different
                reporting methods. Their totals should
                not be directly compared.
            </p>

        </div>

    `;

    yemenChart.after(evidencePanel);


    // Draw Yemen graph

    function drawYemenChart() {

        const graph = d3.select("#yemen-vis");

        graph.selectAll("*").remove();

        const width = 600;
        const height = 180;

        const svg = graph.append("svg")
            .attr("viewBox", `0 0 ${width} ${height}`)
            .attr("role", "img")
            .attr(
                "aria-label",
                "339 documented U.S. strikes in Yemen during Operation Rough Rider"
            );

        const x = d3.scaleLinear()
            .domain([0, 350])
            .range([30, 550]);

        svg.append("text")
            .attr("x", 30)
            .attr("y", 25)
            .attr("fill", "#625e58")
            .attr("font-size", 14)
            .text("Documented U.S. strikes");

        svg.append("rect")
            .attr("x", x(0))
            .attr("y", 45)
            .attr("height", 55)
            .attr("width", 0)
            .attr("rx", 5)
            .attr("fill", "#a93e17")
            .transition()
            .duration(700)
            .attr("width", x(339) - x(0));

        svg.append("text")
            .attr("x", x(339) - 10)
            .attr("y", 78)
            .attr("text-anchor", "end")
            .attr("fill", "#ffffff")
            .attr("font-size", 18)
            .attr("font-weight", 700)
            .attr("opacity", 0)
            .text("339")
            .transition()
            .delay(700)
            .attr("opacity", 1);

        svg.append("g")
            .attr("transform", "translate(0,115)")
            .call(
                d3.axisBottom(x)
                    .tickValues([0, 100, 200, 300])
            );

    }


    // Connect the existing tabs to their visualizations

    function selectCountry(index) {

        somaliaChart.hidden = index !== 0;
        yemenChart.hidden = index !== 1;
        evidencePanel.hidden = index !== 2;

        if (index === 1) {
            drawYemenChart();
        }

    }

    buttons.forEach((button, index) => {

        button.addEventListener("click", () => {
            selectCountry(index);
        });

    });

    // Show Somalia by default

    selectCountry(0);

}

initializeStrikeCountries();

