
function initializeContractChecklist() {

    const section =
        document.querySelector("#before-signing");

    if (!section) return;

    const checkboxes = Array.from(
        section.querySelectorAll(".contract-checkbox")
    );

    const count =
        section.querySelector("#contract-count");

    const progressBar =
        section.querySelector("#contract-progress-fill");

    const progressContainer =
        section.querySelector("#contract-progress");

    const message =
        section.querySelector("#contract-message");

    const resetButton =
        section.querySelector("#reset-contract");


    // Update checklist progress

    function updateChecklist() {

        const reviewed = checkboxes.filter(
            checkbox => checkbox.checked
        ).length;

        const total = checkboxes.length;

        const percentage = total
            ? reviewed / total * 100
            : 0;


        // Update progress bar

        progressBar.style.width =
            `${percentage}%`;

        count.textContent =
            `${reviewed} of ${total} reviewed`;

        progressContainer.setAttribute(
            "aria-valuenow",
            reviewed
        );


        // Highlight reviewed questions

        checkboxes.forEach(checkbox => {

            const card =
                checkbox.closest(".contract-item");

            card.classList.toggle(
                "reviewed",
                checkbox.checked
            );

        });


        // Update the message

        if (reviewed === 0) {

            message.textContent =
                "Take your time. You don't need to have every answer today.";

        } else if (reviewed === total) {

            message.textContent =
                "You've reviewed all five questions. Continue researching anything you're unsure about and explore the opportunities available to you.";

        } else {

            message.textContent =
                "Keep exploring. Every question is an opportunity to learn more.";

        }

    }


    // Listen for checkbox changes

    checkboxes.forEach(checkbox => {

        checkbox.addEventListener(
            "change",
            updateChecklist
        );

    });


    // Reset checklist

    resetButton.addEventListener("click", () => {

        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });

        updateChecklist();

    });


    // Initialize progress

    progressContainer.setAttribute(
        "aria-valuemax",
        checkboxes.length
    );

    updateChecklist();

}

initializeContractChecklist();
