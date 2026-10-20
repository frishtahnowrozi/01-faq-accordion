document.addEventListener("DOMContentLoaded", () => {
  const groups = document.querySelectorAll(".group");

  groups.forEach((item) => {
    const checkbox = item.querySelector('input[type="checkbox"]');
    const minusIcon = item.querySelector('img[alt="Minus Icon"]');
    const plusIcon = item.querySelector('img[alt="Plus Icon"]');
    const answerText = item.querySelector("p");

    item.addEventListener("click", () => {
      // Small timeout lets the peer hidden checkbox toggle its state first
      setTimeout(() => {
        if (checkbox.checked) {
          answerText.classList.remove("hidden");
          minusIcon.classList.remove("hidden");
          plusIcon.classList.add("hidden");
        } else {
          answerText.classList.add("hidden");
          minusIcon.classList.add("hidden");
          plusIcon.classList.remove("hidden");
        }
      }, 20);
    });
  });
});
