"use strict";
// faq.ts
document.addEventListener("DOMContentLoaded", () => {
    // Select all accordion header elements (the divs containing the question and icons)
    const faqHeaders = document.querySelectorAll(".py-5 > div.flex");
    faqHeaders.forEach((header) => {
        // Make the headers keyboard focusable and accessible
        header.setAttribute("tabindex", "0");
        header.setAttribute("role", "button");
        header.setAttribute("aria-expanded", "false");
        const handleToggle = () => {
            const parentContainer = header.parentElement;
            if (!parentContainer)
                return;
            const answerPanel = parentContainer.querySelector("p");
            const minusIcon = header.querySelector('img[alt="Minus Icon"]');
            const plusIcon = header.querySelector('img[alt="Plus Icon"]');
            if (!answerPanel)
                return;
            // Toggle state variables
            const isExpanded = header.getAttribute("aria-expanded") === "true";
            header.setAttribute("aria-expanded", (!isExpanded).toString());
            if (!isExpanded) {
                // --- EXPAND ---
                answerPanel.classList.remove("hidden"); // Ensure your HTML 'p' doesn't stay hidden
                // Manual class toggles to ensure visibility flips if peer-checked state isn't used
                if (minusIcon)
                    minusIcon.classList.remove("hidden");
                if (plusIcon)
                    plusIcon.classList.add("hidden");
            }
            else {
                // --- COLLAPSE ---
                answerPanel.classList.add("hidden");
                if (minusIcon)
                    minusIcon.classList.add("hidden");
                if (plusIcon)
                    plusIcon.classList.remove("hidden");
            }
        };
        // Trigger on Click
        header.addEventListener("click", handleToggle);
        // Trigger on Enter or Space keys for accessibility
        header.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handleToggle();
            }
        });
    });
});
