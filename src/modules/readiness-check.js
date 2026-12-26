export function initReadinessCheck() {
const readinessForm = document.querySelector("#readiness-form");
const readinessResult = document.querySelector("#readiness-result");
readinessForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!readinessForm.reportValidity() || !readinessResult) return;
  const score = [...new FormData(readinessForm).values()].map(Number).reduce((sum, value) => sum + value, 0);
  const outcome = score <= 3 ? ["A useful starting point","Several foundational questions may benefit from clarification. Start by identifying critical services, owners and the evidence needed to understand their current state."] : score <= 6 ? ["Some foundations are visible","Your responses suggest that some practices are established while others may need more consistent ownership, evidence or testing."] : ["Established practices to keep testing","Your responses indicate that several practices are described as routine. Continue validating them through evidence, exercises and reviews; documented practice is not proof that controls are effective."];
  readinessResult.hidden = false;
  readinessResult.innerHTML = `<span class="result-label">REFLECTION / NOT A SECURITY RATING</span><h3>${outcome[0]}</h3><p>${outcome[1]}</p><button class="result-reset" type="reset" form="readiness-form">Review answers again</button>`;
  readinessResult.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",block:"nearest"});
});
readinessForm?.addEventListener("reset", () => { if (readinessResult) readinessResult.hidden = true; });


}
