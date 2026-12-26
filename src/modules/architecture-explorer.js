export function initArchitectureExplorer() {
const systemDetails = {
  intelligence: { index:"01 / INTELLIGENCE", title:"Understand the environment.", description:"Build a decision-relevant picture from evidence, signals, assets, dependencies and the context in which systems operate.", points:["Identify what matters and why.","Distinguish meaningful signals from noise.","Make assumptions and uncertainty visible."], footer:"THE INPUT TO INFORMED SECURITY DECISIONS" },
  engineering: { index:"02 / ENGINEERING", title:"Design protection into the system.", description:"Translate context and requirements into proportionate architectures, safeguards and controls that can be tested and maintained.", points:["Define boundaries, dependencies and trust assumptions.","Integrate safeguards into design and operation.","Verify that controls behave as intended."], footer:"TURNING UNDERSTANDING INTO PRACTICAL CONTROL" },
  resilience: { index:"03 / RESILIENCE", title:"Prepare systems to endure.", description:"Understand how important services withstand disruption, recover from failure and improve through testing and evidence.", points:["Map critical dependencies and recovery priorities.","Exercise continuity and recovery assumptions.","Capture lessons and improve readiness."], footer:"SUSTAINING IMPORTANT SERVICES THROUGH CHANGE" }
};
const explorerDetail = document.querySelector("#explorer-detail");
document.querySelectorAll("[data-system-node]").forEach((button) => button.addEventListener("click", () => {
  const detail = systemDetails[button.dataset.systemNode];
  if (!detail || !explorerDetail) return;
  document.querySelectorAll("[data-system-node]").forEach((node) => { const active = node === button; node.classList.toggle("is-active", active); node.setAttribute("aria-pressed", String(active)); });
  explorerDetail.innerHTML = `<span class="detail-index">${detail.index}</span><p class="detail-overline">DISCIPLINE / ${detail.index.split(" / ")[1]}</p><h3>${detail.title}</h3><p class="detail-copy">${detail.description}</p><ul>${detail.points.map((point) => `<li>${point}</li>`).join("")}</ul><div class="detail-foot">${detail.footer}</div>`;
}));

}
