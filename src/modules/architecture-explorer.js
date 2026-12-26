export function initArchitectureExplorer() {
const systemDetails = {
  intelligence: { index:"01 / INTELLIGENCE", title:"Understand the environment.", description:"Develop a grounded picture of the threat landscape, exposed assets, identities, AI-enabled attack patterns and the dependencies that shape organisational risk.", points:["Understand relevant threat actors, tactics, techniques and adversarial AI use.","Identify exposed assets, vulnerabilities, AI components and material attack paths.","Separate verified intelligence from AI-generated suggestions, assumptions and uncertainty."], footer:"THE INPUT TO INFORMED SECURITY DECISIONS" },
  engineering: { index:"02 / ENGINEERING", title:"Design protection into the system.", description:"Translate risk and security requirements into defensible architectures for conventional infrastructure and AI-enabled systems, with clear identity, data and execution boundaries.", points:["Apply least privilege to people, services, models and agents.","Secure AI integrations, data flows, retrieval and tool execution.","Test control coverage and document assurance evidence."], footer:"TURNING UNDERSTANDING INTO PRACTICAL CONTROL" },
  resilience: { index:"03 / RESILIENCE", title:"Prepare systems to endure.", description:"Connect security monitoring and incident readiness with the ability to detect misuse, contain disruption, restore critical services and learn from events—including those involving AI-enabled systems.", points:["Consider telemetry, detection, triage and escalation.","Prepare containment, incident coordination and recovery.","Test backup integrity, continuity and recovery assumptions."], footer:"SUSTAINING IMPORTANT SERVICES THROUGH CHANGE" }
};
const explorerDetail = document.querySelector("#explorer-detail");
document.querySelectorAll("[data-system-node]").forEach((button) => button.addEventListener("click", () => {
  const detail = systemDetails[button.dataset.systemNode];
  if (!detail || !explorerDetail) return;
  document.querySelectorAll("[data-system-node]").forEach((node) => { const active = node === button; node.classList.toggle("is-active", active); node.setAttribute("aria-pressed", String(active)); });
  explorerDetail.innerHTML = `<span class="detail-index">${detail.index}</span><p class="detail-overline">DISCIPLINE / ${detail.index.split(" / ")[1]}</p><h3>${detail.title}</h3><p class="detail-copy">${detail.description}</p><ul>${detail.points.map((point) => `<li>${point}</li>`).join("")}</ul><div class="detail-foot">${detail.footer}</div>`;
}));

}
