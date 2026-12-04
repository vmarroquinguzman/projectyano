
function initializeToolkit() {

    const websiteURL =
        "https://vmarroquinguzman.github.io/projectyano/";

    const copyButton =
        document.querySelector("#copy-website-link");

    const shareButton =
        document.querySelector("#share-website");

    const status =
        document.querySelector("#share-status");

    const qrContainer =
        document.querySelector("#website-qr");

    const downloadButton =
        document.querySelector("#download-qr");


    // Copy website link

    copyButton?.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(
                websiteURL
            );

            status.textContent =
                "Website link copied!";

        } catch {

            status.textContent =
                `Share this link: ${websiteURL}`;

        }

    });


    // Native sharing on supported devices

    if (navigator.share && shareButton) {

        shareButton.hidden = false;

        shareButton.addEventListener("click", async () => {

            try {

                await navigator.share({

                    title: "Before You Sign",

                    text:
                        "Explore this educational resource developed in collaboration with Project YANO.",

                    url: websiteURL

                });

            } catch (error) {

                if (error.name !== "AbortError") {

                    status.textContent =
                        "Sharing unavailable. Try copying the link.";

                }

            }

        });

    }


    // Generate QR code

    if (
        qrContainer &&
        typeof QRCode !== "undefined"
    ) {

        const qrWrapper = document.createElement("div");

        qrWrapper.style.background = "#ffffff";
        qrWrapper.style.padding = "16px";

        qrContainer.appendChild(qrWrapper);

        new QRCode(qrWrapper, {

            text: websiteURL,
            width: 256,
            height: 256,

            colorDark: "#202020",
            colorLight: "#ffffff",

            correctLevel: QRCode.CorrectLevel.H

        });

    } else if (qrContainer) {

        qrContainer.textContent =
            "QR code currently unavailable.";

        if (downloadButton) {
            downloadButton.disabled = true;
        }

    }


    // Download QR code as PNG

    downloadButton?.addEventListener("click", () => {

        const canvas =
            qrContainer?.querySelector("canvas");

        if (!canvas) {

            status.textContent =
                "QR code is not available.";

            return;

        }

        // Add a white margin for reliable scanning

        const output = document.createElement("canvas");

        const margin = 32;

        output.width = canvas.width + margin * 2;
        output.height = canvas.height + margin * 2;

        const context = output.getContext("2d");

        context.fillStyle = "#ffffff";

        context.fillRect(
            0, 0, output.width, output.height
        );

        context.drawImage(
            canvas, margin, margin
        );

        const link = document.createElement("a");

        link.download = "project-yano-qr-code.png";

        link.href = output.toDataURL("image/png");

        link.click();

    });

}

initializeToolkit();
