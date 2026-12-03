
function createStrikesChart() {

    const section = document.querySelector("#strikes");

    if (!section) return;

    const interactive = section.querySelector(".interactive");

    if (!interactive) return;

    // Verified data
    const data = [
        { year: "2024", strikes: 10 },
        { year: "2025", strikes: 124 },
        { year: "2026*", strikes: 49 }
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

        <div id="strikes-vis"></div>

        <div id="strikes-tooltip" aria-live="polite">
            Hover over a bar to explore the data.
        </div>

        <p class="chart-source">
            *2026 data is partial and was reported
            on April 2, 2026.
            Cumulative totals begin in 2024.
            <br><br>
            Source:
            <a href="https://www.militarytimes.com/news/your-military/2026/04/02/us-carried-out-nearly-50-strikes-in-somalia-so-far-this-year/"
               target="_blank"
               rel="noopener noreferrer">
                Military Times, citing AFRICOM
            </a>
        </p>
    `;

    interactive.appendChild(container);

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
            d.year === "2026*"
                ? "#dfa98d"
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
            .text("Hover over a bar to explore the data.");
    }

    // Hover interactions

    function showTooltip(event, d) {

        d3.selectAll("#strikes-vis .strike-bar")
            .style("opacity", 0.4);

        d3.select(event.currentTarget)
            .style("opacity", 1);

        const explanation = d.year === "2026*"
            ? "Partial-year data reported on April 2, 2026."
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
            .text("Hover over a bar to explore the data.");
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
