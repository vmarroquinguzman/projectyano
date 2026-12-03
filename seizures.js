
async function createSeizuresMap() {

    const section = document.querySelector("#seizures");

    if (!section) return;

    const interactive = section.querySelector(".interactive");
    const tabs = section.querySelector(".tabs");
    const buttons = tabs.querySelectorAll("button");

    // Countries featured in the visualization

    const locations = [
        {
            name: "Panama",
            countryId: 591,
            coordinates: [-79.5, 9],
            index: 0,
            year: "1989",
            dx: -15,
            dy: -12,
            anchor: "end"
        },
        {
            name: "Venezuela",
            countryId: 862,
            coordinates: [-66.9, 7],
            index: 1,
            year: "2026",
            dx: 15,
            dy: 20,
            anchor: "start"
        }
    ];

    // Create the map container

    const container = document.createElement("div");

    container.id = "seizures-map";

    container.innerHTML = `
        <div class="world-map-header">
            <div>
                <h3>Military Intervention and Resources</h3>
                <p>Select a country to explore an example.</p>
            </div>

            <button id="reset-world-map" type="button">
                Reset map ↺
            </button>
        </div>

        <div id="world-vis"></div>

        <div class="world-map-legend">
            <span class="world-legend-dot"></span>
            Countries featured in our research
        </div>
    `;

    interactive.insertBefore(container, tabs);

    const width = 850;
    const height = 470;

    const svg = d3.select("#world-vis")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("role", "group")
        .attr("aria-label", "Interactive map of Panama and Venezuela");

    const mapGroup = svg.append("g");

    // Load world geographic boundaries

    const world = await d3.json(
        "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
    );

    const countries = topojson.feature(
        world,
        world.objects.countries
    );

    // Set the geographic projection

    const projection = d3.geoNaturalEarth1()
        .fitExtent(
            [[15, 15], [width - 15, height - 15]],
            countries
        );

    const path = d3.geoPath(projection);

    // Draw countries

    const countryPaths = mapGroup.append("g")
        .selectAll("path")
        .data(countries.features)
        .join("path")
        .attr("d", path)
        .attr("class", d => {

            const featured = locations.some(
                location => location.countryId === Number(d.id)
            );

            return featured
                ? "world-country featured-country"
                : "world-country";
        });

    // Draw markers

    const markers = mapGroup.append("g")
        .selectAll(".world-marker")
        .data(locations)
        .join("g")
        .attr("class", "world-marker")
        .attr("role", "button")
        .attr("tabindex", 0)
        .attr("aria-label", d => `Explore ${d.name}`)
        .attr("transform", d => {

            const [x, y] = projection(d.coordinates);

            return `translate(${x}, ${y})`;
        });

    // Marker circles

    markers.append("circle")
        .attr("class", "world-marker-halo")
        .attr("r", 14);

    markers.append("circle")
        .attr("class", "world-marker-dot")
        .attr("r", 5);

    // Country labels

    markers.append("text")
        .attr("class", "world-marker-label")
        .attr("x", d => d.dx)
        .attr("y", d => d.dy)
        .attr("text-anchor", d => d.anchor)
        .text(d => d.name);

    // Zoom behavior

    const zoom = d3.zoom()
        .scaleExtent([1, 8])
        .extent([[0, 0], [width, height]])
        .translateExtent([[0, 0], [width, height]])
        .on("zoom", event => {

            mapGroup.attr(
                "transform",
                event.transform
            );

            // Keep labels and markers readable when zoomed

            markers.attr("transform", d => {

                const [x, y] = projection(d.coordinates);

                return `
                    translate(${x}, ${y})
                    scale(${1 / event.transform.k})
                `;
            });
        });

    svg.call(zoom)
        .on("wheel.zoom", null)
        .on("dblclick.zoom", null);

    // Update highlighted country

    function updateSelection(index) {

        markers
            .classed("active", d => d.index === index)
            .attr("aria-pressed", d =>
                String(d.index === index)
            );

        countryPaths.classed("selected-country", d => {

            const location = locations.find(
                item => item.index === index
            );

            return location
                ? Number(d.id) === location.countryId
                : false;
        });
    }

    // Zoom into a selected location

    function zoomToCountry(location) {

        const [x, y] = projection(location.coordinates);

        const scale = 4;

        svg.transition()
            .duration(850)
            .call(
                zoom.transform,
                d3.zoomIdentity
                    .translate(width / 2, height / 2)
                    .scale(scale)
                    .translate(-x, -y)
            );
    }

    // Reset map

    function resetMap() {

        svg.transition()
            .duration(700)
            .call(
                zoom.transform,
                d3.zoomIdentity
            );
    }

    // Clickable country boundaries

    countryPaths
        .filter(d =>
            locations.some(
                location =>
                    location.countryId === Number(d.id)
            )
        )
        .on("click", (event, d) => {

            const location = locations.find(
                item => item.countryId === Number(d.id)
            );

            buttons[location.index].click();
        });

    // Clickable markers

    markers.on("click", (event, d) => {

        event.stopPropagation();

        buttons[d.index].click();
    });

    // Keyboard accessibility

    markers.on("keydown", (event, d) => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            buttons[d.index].click();
        }
    });

    // Connect the map to the existing buttons

    buttons.forEach((button, index) => {

        button.addEventListener("click", () => {

            updateSelection(index);

            const location = locations.find(
                item => item.index === index
            );

            if (location) {
                zoomToCountry(location);
            } else {
                resetMap();
            }
        });
    });

    document.querySelector("#reset-world-map")
        .addEventListener("click", resetMap);

    updateSelection(0);
}

createSeizuresMap().catch(error => {

    console.error("Could not load world map:", error);

    const map = document.querySelector("#world-vis");

    if (map) {
        map.textContent =
            "Map unavailable. Explore the examples using the buttons below.";
    }
});
