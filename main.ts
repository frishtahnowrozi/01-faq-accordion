// faq.ts

// main.ts
document.addEventListener("DOMContentLoaded", (): void => {
  // Target the individual question sections
  const faqContainers = document.querySelectorAll<HTMLDivElement>(".py-5");

  faqContainers.forEach((container: HTMLDivElement): void => {
    // Find the clickable header layout row, the text answer paragraph, and both icons
    const header =
      container.querySelector<HTMLDivElement>('div[class*="flex"]');
    const answer = container.querySelector<HTMLParagraphElement>("p");
    const minusIcon = container.querySelector<HTMLImageElement>(
      'img[alt="Minus Icon"]',
    );
    const plusIcon = container.querySelector<HTMLImageElement>(
      'img[alt="Plus Icon"]',
    );

    if (!header || !answer) return;

    // Add click event to toggle active visibility status
    header.addEventListener("click", (): void => {
      const isHidden = answer.classList.contains("hidden");

      if (isHidden) {
        answer.classList.remove("hidden");
        if (minusIcon) minusIcon.classList.remove("hidden");
        if (plusIcon) plusIcon.classList.add("hidden");
      } else {
        answer.classList.add("hidden");
        if (minusIcon) minusIcon.classList.add("hidden");
        if (plusIcon) plusIcon.classList.remove("hidden");
      }
    });
  });
});
