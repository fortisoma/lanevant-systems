const checklists = document.querySelectorAll("[data-checklist]");

for (const checklist of checklists) {
  const inputs = [...checklist.querySelectorAll('input[type="checkbox"]')];
  const result = checklist.querySelector(".check-result");
  const reset = checklist.querySelector("[data-reset]");

  const update = () => {
    const selected = inputs.filter((input) => input.checked).length;
    if (!result) return;
    result.textContent = selected === 0
      ? "Select the statements you can confidently evidence. This is a reflection, not a score."
      : selected === inputs.length
        ? "All prompts selected. Consider retaining the evidence that supports each statement and reviewing it as the environment changes."
        : `${selected} of ${inputs.length} statements selected. Use the remaining prompts to identify where evidence or ownership may need attention.`;
  };

  inputs.forEach((input) => input.addEventListener("change", update));
  reset?.addEventListener("click", () => {
    inputs.forEach((input) => { input.checked = false; });
    update();
    inputs[0]?.focus();
  });
}
