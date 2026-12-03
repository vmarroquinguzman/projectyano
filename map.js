
async function createUSMap() {

    const section = document.querySelector("#invasions");

    if (!section) return;

    const interactive = section.querySelector(".interactive");
    const tabs = section.querySelector(".tabs");
    const buttons = tabs.querySelectorAll("button");

    // Create map container
    const mapContainer = document.createElement("div");
    mapContainer.id = "us-map";

    interactive.insertBefore(mapContainer, tabs);

    const cities = [
        {
            name: "Los Angeles",
            coordinates: [-118.2437, 34.0522],
            index: 0,
            dx: -12,
            dy: 22,
            anchor: "end"
        },
        {
            name: "Portland",
            coordinates: [-122.6765, 45.5231],
            index: 1,
            dx: 14,
            dy: -10,
            anchor: "start"
        },
        {
            name: "Chicago",
            coordinates: [-87.6298, 41.8781],
            index: 2,
            dx: 14,
            dy: -10,
            anchor: "start"
        }
    ];

    const width = 800;
    const height = 500;

    const svg = d3.select("#us-map")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("role", "group")
        .attr("aria-label", "Interactive map of three US cities");

    // Load US geographic data
    const us = await d3.json(
        "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json"
    );

    const states = topojson.feature(
        us,
        us.objects.states
    );

    const projection = d3.geoAlbersUsa()
        .fitExtent(
            [[20, 20], [width - 20, height - 20]],
            states
        );

    const path = d3.geoPath(projection);

    // Draw states
    svg.append("g")
        .selectAll("path")
        .data(states.features)
        .join("path")
        .attr("class", "map-state")
        .attr("d", path);

    // Draw city markers
    const markers = svg.append("g")
        .selectAll(".city-marker")
        .data(cities)
        .join("g")
        .attr("class", "city-marker")
        .attr("role", "button")
        .attr("tabindex", 0)
        .attr("aria-label", d => d.name)
        .attr("transform", d => {
            const [x, y] = projection(d.coordinates);
            return `translate(${x}, ${y})`;
        });

    // Outer circle
    markers.append("circle")
        .attr("class", "marker-halo")
        .attr("r", 18);

    // Inner circle
    markers.append("circle")
        .attr("class", "marker-dot")
        .attr("r", 7);

    // City labels
    markers.append("text")
        .attr("x", d => d.dx)
        .attr("y", d => d.dy)
        .attr("text-anchor", d => d.anchor)
        .text(d => d.name);

    function updateMap(index) {

        markers
            .classed("active", d => d.index === index)
            .attr("aria-pressed", d =>
                String(d.index === index)
            );
    }

    // Clicking a map marker selects the corresponding tab
    markers.on("click", (event, d) => {
        buttons[d.index].click();
    });

    // Keyboard accessibility
    markers.on("keydown", (event, d) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            buttons[d.index].click();
        }
    });

    // Synchronize existing buttons with the map
    buttons.forEach((button, index) => {
        button.addEventListener("click", () => {
            updateMap(index);
        });
    });

    updateMap(0);
}

createUSMap().catch(error => {
    console.error("Could not load US map:", error);

    const map = document.querySelector("#us-map");

    if (map) {
        map.textContent =
            "Map unavailable. Explore the cities using the buttons below.";
    }
});
