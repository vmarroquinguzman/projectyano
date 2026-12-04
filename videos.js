
const videoContent = {

    deportation: {
        title: "Deportation",
        file: "videos/deportation.mp4",
        captions: "videos/deportation.vtt",
        description:
            "Military service, immigration enforcement, and citizenship."
    },

    seizures: {
        title: "Seizures",
        file: "videos/seizures.mp4",
        captions: "videos/seizures.vtt",
        description:
            "Military intervention, natural resources, and national sovereignty."
    },

    strikes: {
        title: "Strikes",
        file: "videos/strikes.mp4",
        captions: "videos/strikes.vtt",
        description:
            "Military air operations and their impact on civilian communities."
    },

    invasions: {
        title: "U.S. Invasions",
        file: "videos/invasions.mp4",
        captions: "videos/invasions.vtt",
        description:
            "Military deployments within the United States."
    }

};


function initializeVideos() {

    Object.entries(videoContent).forEach(([id, item]) => {

        const section = document.getElementById(id);

        if (!section) return;

        const placeholder = section.querySelector(
            ".video-placeholder"
        );

        if (!placeholder) return;

        const card = document.createElement("div");

        card.className = "educational-video";

        card.innerHTML = `

            <p class="video-eyebrow">
                WATCH THE VIDEO
            </p>

            <div class="video-frame">

                <div class="video-fallback">

                    <span class="video-brand">
                        PROJECT YANO
                    </span>

                    <div class="video-play-symbol"
                         aria-hidden="true">
                        ▷
                    </div>

                    <h3>${item.title}</h3>

                    <p>Educational video coming soon</p>

                </div>

                <video controls
                       playsinline
                       preload="none"
                       hidden
                       aria-label="${item.title} educational video">
                </video>

            </div>

            <div class="video-description">

                <h3>${item.title}</h3>

                <p>${item.description}</p>

            </div>

            <details class="video-transcript">

                <summary>Read video transcript</summary>

                <div class="transcript-content">
                    Transcript coming soon.
                </div>

            </details>

        `;

        placeholder.replaceWith(card);

        const video = card.querySelector("video");

        const fallback = card.querySelector(
            ".video-fallback"
        );

        // Check whether the video file exists.

        fetch(item.file, { method: "HEAD" })
            .then(response => {

                const type =
                    response.headers.get("content-type") || "";

                if (
                    response.ok &&
                    (
                        type.startsWith("video/") ||
                        type.includes("octet-stream")
                    )
                ) {

                    video.src = item.file;

                    video.hidden = false;
                    fallback.hidden = true;

                }

            })
            .catch(() => {
                // Keep the placeholder if the file is unavailable.
            });

        // Restore the placeholder if playback fails.

        video.addEventListener("error", () => {

            video.hidden = true;
            fallback.hidden = false;

            fallback.querySelector("p").textContent =
                "Video currently unavailable.";

        });

        // Load captions when available.

        fetch(item.captions)
            .then(response => {

                if (!response.ok) {
                    throw new Error("Captions unavailable");
                }

                return response.text();

            })
            .then(text => {

                if (!text.trim().startsWith("WEBVTT")) {
                    return;
                }

                const track =
                    document.createElement("track");

                track.kind = "captions";
                track.label = "English";
                track.srclang = "en";
                track.src = item.captions;

                video.appendChild(track);

            })
            .catch(() => {});

        // Load the transcript from a text file.

        fetch(`videos/${id}.txt`)
            .then(response => {

                if (!response.ok) {
                    throw new Error("Transcript unavailable");
                }

                return response.text();

            })
            .then(text => {

                if (
                    !text.trim() ||
                    /^\s*</.test(text)
                ) return;

                card.querySelector(
                    ".transcript-content"
                ).textContent = text;

            })
            .catch(() => {});

        // Pause other videos when one starts playing.

        video.addEventListener("play", () => {

            document.querySelectorAll(
                ".educational-video video"
            ).forEach(otherVideo => {

                if (otherVideo !== video) {
                    otherVideo.pause();
                }

            });

        });

    });

}

initializeVideos();
