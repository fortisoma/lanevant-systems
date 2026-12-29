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

  const topologyDetails = {
    threat: { title:"Threat activity", copy:"External actors, campaigns and techniques can create pressure on exposed systems. This node represents the threat context that informs defensive priorities; the signal shown is illustrative, not a live alert or detection feed." },
    surface: { title:"Attack surface", copy:"Internet-facing services, endpoints, applications, APIs, suppliers and misconfigurations can create routes into a digital environment. Understanding what is exposed—and how it changes—helps teams prioritise meaningful risk." },
    identity: { title:"Identity & access", copy:"Identity establishes who or what can access a system, data or action. Authentication, least privilege, privileged access, workload identity and clear trust boundaries help limit unauthorised access and lateral movement." },
    controls: { title:"Security controls", copy:"Policies, segmentation, secure configuration, encryption and protective safeguards reduce the likelihood or impact of compromise. Controls should be proportionate to risk and tested rather than assumed effective." },
    assets: { title:"Protected assets", copy:"Applications, infrastructure, information and AI-enabled components are the assets an organisation needs to protect. Their business importance, data sensitivity and dependencies shape the level of protection required." },
    detection: { title:"Security detection", copy:"Logs, telemetry and relevant signals can help identify suspicious activity or control failures. Useful detection depends on appropriate coverage, context, triage and a clear route for human review." },
    recovery: { title:"Response & recovery", copy:"Incident response coordinates investigation, containment, communication and remediation. Recovery restores trusted services and data, validates integrity and feeds lessons back into stronger defences." }
  };
  const panel = document.querySelector("#topology-detail");
  const title = document.querySelector("#topology-detail-title");
  const copy = document.querySelector("#topology-detail-copy");
  const close = panel?.querySelector(".topology-dialog-close");
  const topologyNodes = [...document.querySelectorAll("[data-topology-node]")];
  let activeTopologyNode = null;

  const resetTopologyState = () => {
    topologyNodes.forEach((node) => {
      node.classList.remove("is-selected");
      node.setAttribute("aria-expanded", "false");
    });
    const previous = activeTopologyNode;
    activeTopologyNode = null;
    previous?.focus();
  };

  const closeTopologyDetail = () => {
    if (panel?.open) panel.close();
  };

  const openTopologyDetail = (node) => {
    const detail = topologyDetails[node.dataset.topologyNode];
    if (!detail || !panel || !title || !copy || panel.open) return;
    topologyNodes.forEach((item) => {
      const selected = item === node;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-expanded", String(selected));
    });
    activeTopologyNode = node;
    title.textContent = detail.title;
    copy.textContent = detail.copy;
    panel.showModal();
  };

  topologyNodes.forEach((node) => {
    node.setAttribute("aria-expanded", "false");
    node.setAttribute("aria-haspopup", "dialog");
    node.setAttribute("aria-controls", "topology-detail");
    node.addEventListener("click", () => openTopologyDetail(node));
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openTopologyDetail(node);
      }
    });
  });

  panel?.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusable = [...panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter((element) => !element.hasAttribute("hidden") && element.getAttribute("aria-hidden") !== "true");
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (focusable.length === 1) {
      event.preventDefault();
      first.focus();
      return;
    }
    if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });

  close?.addEventListener("click", closeTopologyDetail);
  panel?.addEventListener("close", resetTopologyState);
  panel?.addEventListener("click", (event) => {
    if (event.target === panel) closeTopologyDetail();
  });
}
