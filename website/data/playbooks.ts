import type { PlaybookArticle } from "@/types/playbook";

export const playbooks: PlaybookArticle[] = [
  {
    slug: "firmware-code-review",
    title: "Firmware Code Review Checklist",
    description:
      "A practical checklist for reviewing embedded firmware before release.",
    seoDescription:
      "Firmware code review checklist for embedded products: correctness, watchdog reliability, hardware contracts, security, OTA, and release gates.",
    status: "published",
    intro: [
      "Firmware reviews fail when they only look for style and obvious bugs. Before release, I review for the ways embedded products actually break in the field: race conditions, silent watchdog loops, unsafe assumptions about hardware, and updates that brick devices.",
      "This checklist is what I use with engineering teams before a build is treated as release-candidate quality.",
    ],
    sections: [
      {
        heading: "Correctness and control flow",
        items: [
          "State machines have explicit transitions, invalid-state handling, and no silent fall-through paths.",
          "Error returns are checked; failures propagate to a defined recovery or fault path.",
          "ISR work is short; deferred work is clear and concurrency assumptions are documented.",
          "Timeouts exist for blocking waits on peripherals, buses, and external services.",
          "Magic numbers are replaced with named constants tied to hardware or protocol specs.",
        ],
      },
      {
        heading: "Reliability and resource use",
        items: [
          "Watchdog strategy is intentional: kick points match real progress, not just main-loop survival.",
          "Stack, heap, and static RAM budgets are reviewed for worst-case paths, not happy paths only.",
          "Buffers have ownership rules; no use-after-free or double-free across module boundaries.",
          "Power-loss and reset behavior leaves non-volatile state consistent or recoverable.",
          "Long-running loops and retries cannot starve higher-priority safety or communication tasks.",
        ],
      },
      {
        heading: "Hardware and interface contracts",
        items: [
          "Pinmux, clocks, and peripheral init match the schematic and BSP assumptions.",
          "Bus transactions handle NACK, arbitration loss, and bus-off recovery where applicable.",
          "Sensor and actuator ranges are validated; out-of-range values take a safe action.",
          "Boot-time diagnostics can distinguish hardware faults from firmware configuration faults.",
          "Manufacturing and test hooks cannot be left enabled in production images.",
        ],
      },
      {
        heading: "Security and update readiness",
        items: [
          "Secrets are not hardcoded; debug interfaces are locked down for production builds.",
          "Input from network, serial, USB, and flash is treated as untrusted and length-checked.",
          "OTA or field update paths verify authenticity/integrity before committing a new image.",
          "Failed updates roll back or leave the device in a recoverable bootloader state.",
          "Logging does not leak credentials, keys, or personally identifiable product data.",
        ],
      },
      {
        heading: "Release gate",
        items: [
          "Unit and integration tests cover fault injection for the riskiest modules.",
          "Change summary lists hardware variants, configs, and migration notes for this build.",
          "Known issues are recorded with severity and customer impact, not buried in chat.",
          "Someone other than the author can reproduce the build from the tagged sources.",
        ],
      },
    ],
    closing: [
      "A pass on this checklist does not replace system test or certification evidence. It does keep release reviews focused on the failure modes that embedded products see after ship.",
    ],
  },
  {
    slug: "architecture-review",
    title: "Embedded Product Architecture Review",
    description:
      "Questions I ask before approving an embedded or IoT product architecture.",
    seoDescription:
      "Embedded product architecture review questions covering platform boundaries, hardware variants, security, reliability, OTA, and operability.",
    status: "published",
    intro: [
      "I approve architecture when the team can explain how the product will evolve—not only how the first prototype works. The questions below are the ones I ask before locking a platform direction.",
      "If answers are vague, the architecture is not ready. Ambiguity at this stage becomes schedule risk, branch explosion, or security debt later.",
    ],
    sections: [
      {
        heading: "Product and platform intent",
        items: [
          "What customer jobs must this platform support in the first release versus later variants?",
          "Which parts are meant to be reusable across SKUs, and which are intentionally product-specific?",
          "What is explicitly out of scope so the team does not quietly expand the design mid-program?",
          "How will success be measured: latency, battery life, certification path, unit cost, or field uptime?",
        ],
      },
      {
        heading: "Boundaries and ownership",
        items: [
          "Where are the hard module boundaries between BSP, middleware, application, and cloud/device APIs?",
          "Who owns each interface contract, and how are breaking changes reviewed?",
          "Can hardware variants be absorbed behind HAL/BSP seams without forking the product core?",
          "Are cross-cutting concerns (logging, fault codes, config, security) designed once or reinvented per subsystem?",
        ],
      },
      {
        heading: "Reliability, security, and lifecycle",
        items: [
          "What are the fail-safe behaviors when sensors, networks, or power are unavailable?",
          "How do secure boot, identity, update, and key management work across manufacturing and field life?",
          "What observability exists for root-cause analysis after deployment?",
          "How are long-lived devices migrated when protocols, certificates, or backends change?",
        ],
      },
      {
        heading: "Delivery realism",
        items: [
          "Which risks are known today, and what spikes or prototypes reduce them before full build-out?",
          "Does the architecture match team skills and supplier constraints, or does it assume ideal staffing?",
          "What is the path from EVT/DVT builds to production configuration control?",
          "If the schedule compresses, which architectural commitments stay non-negotiable?",
        ],
      },
    ],
    closing: [
      "I look for crisp ownership, variant strategy, and lifecycle thinking. Clever diagrams without those answers are not an architecture I will approve.",
    ],
  },
  {
    slug: "dfmea",
    title: "DFMEA for Embedded Products",
    description:
      "A practical DFMEA approach for hardware and firmware product teams.",
    seoDescription:
      "Practical DFMEA for embedded hardware and firmware: failure modes, severity, detection, design controls, and when to run the analysis.",
    status: "published",
    intro: [
      "DFMEA becomes theater when teams fill spreadsheets after the design is frozen. I use it earlier—as a design conversation that forces clarity on what can fail, how customers get hurt, and which controls belong in hardware, firmware, process, or test.",
      "The goal is not a perfect scorecard. The goal is fewer surprises in EVT/DVT, certification, and field returns.",
    ],
    sections: [
      {
        heading: "When to run it",
        items: [
          "Start after the architecture and primary interfaces are proposed, not after tooling quotes are signed.",
          "Revisit when a major subsystem, supplier, or use-case changes—not only at a calendar gate.",
          "Include firmware, hardware, manufacturing, quality, and systems owners in the same session.",
          "Keep the first pass narrow: top product risks, not every net and line of code.",
        ],
      },
      {
        heading: "Failure modes worth writing down",
        items: [
          "Loss of sensing, actuation, communication, power, or timing that changes product behavior.",
          "Partial failures: degraded accuracy, intermittent links, brownouts, and stuck states.",
          "Update and configuration failures that leave devices unrecoverable or insecure.",
          "Manufacturing and assembly mistakes that software cannot detect after ship.",
          "Human factors: incorrect install, misuse, and service actions that look like design faults.",
        ],
      },
      {
        heading: "Severity, occurrence, and detection",
        items: [
          "Score severity from customer harm and regulatory impact, not from engineering inconvenience.",
          "Estimate occurrence from evidence: prior products, supplier data, stress tests—not optimism.",
          "Treat detection honestly: if the fault is only found after customer complaint, detection is weak.",
          "High severity with weak detection gets a design or process control, not a documentation note.",
        ],
      },
      {
        heading: "Controls that change the design",
        items: [
          "Prefer prevention over detection: safer defaults, watchdogs, interlocks, and fail-safe states.",
          "Assign an owner, artifact, and verification method for every high-risk action item.",
          "Link actions to requirements, schematics, firmware stories, or process work instructions.",
          "Close the loop in bring-up and system test; an open DFMEA item is an open product risk.",
        ],
      },
    ],
    closing: [
      "A useful DFMEA is short enough that leaders read it and concrete enough that engineers can act on it. If it only exists to satisfy a checklist, redesign the process.",
    ],
  },
  {
    slug: "hiring",
    title: "Hiring Embedded Engineers",
    description:
      "How I evaluate firmware, Embedded Linux, and hardware candidates.",
    seoDescription:
      "Hiring embedded engineers framework: signals for firmware and Embedded Linux talent, interview structure, and decision discipline.",
    status: "published",
    intro: [
      "Embedded hiring fails when interviews reward trivia or polished talk without proof of shipped judgment. I hire for people who can debug under uncertainty, respect hardware constraints, and write software that survives the field.",
      "The process below is what I use to separate strong operators from candidates who only sound experienced.",
    ],
    sections: [
      {
        heading: "Signals I look for",
        items: [
          "Ownership of a product slice end-to-end: bring-up, debug, test, and release—not only ticket completion.",
          "Comfort with schematics, scopes, logs, and datasheets as primary debugging tools.",
          "Clear reasoning about trade-offs: memory, power, latency, safety, and maintainability.",
          "Evidence of collaboration with hardware, test, manufacturing, or cloud partners.",
          "Humility about unknowns and a habit of writing down assumptions.",
        ],
      },
      {
        heading: "Interview structure",
        items: [
          "Screen for recent hands-on work: what broke, how they found it, and what changed in the design.",
          "Give a practical debugging or design prompt close to the role: race, peripheral fault, boot failure, or interface contract.",
          "Ask them to walk a past design: interfaces, failure modes, and what they would do differently.",
          "For Linux roles, probe BSP/userspace boundaries, device trees, and bring-up sequencing—not only kernel trivia.",
          "For hardware-leaning roles, probe power, signal integrity awareness, DFM constraints, and testability.",
        ],
      },
      {
        heading: "What strong answers sound like",
        items: [
          "Specific measurements and artifacts: waveforms, logs, stack traces, schematics revisions.",
          "Explicit risk thinking: what they verified, what they deferred, and why.",
          "Ability to explain complex systems simply without hiding behind jargon.",
          "Respect for production realities: variants, yield, certification, and supportability.",
        ],
      },
      {
        heading: "Decision discipline",
        items: [
          "Score against the role scorecard before comparing personalities or pedigree.",
          "Require at least one interviewer who has shipped similar work to veto or champion.",
          "Prefer a smaller team of high-signal engineers over filling seats quickly.",
          "Give candidates a clear scope for the first 90 days so success criteria are shared.",
        ],
      },
    ],
    closing: [
      "Great embedded engineers leave systems clearer than they found them. Hire for that habit, then give them architecture ownership worth staying for.",
    ],
  },
  {
    slug: "embedded-linux",
    title: "Embedded Linux Bring-up Checklist",
    description:
      "BSP and Linux platform checklist from first boot to production readiness.",
    seoDescription:
      "Embedded Linux bring-up checklist for BSP teams: boot reliability, drivers, secure boot, OTA, observability, and production readiness.",
    status: "published",
    intro: [
      "Linux bring-up is successful when the board becomes a maintainable product platform—not when `login:` first appears. I treat BSP work as product foundation: boot reliability, hardware abstraction, update safety, and observability.",
      "This checklist is the order I expect teams to prove before calling a Linux platform ready for application development at scale.",
    ],
    sections: [
      {
        heading: "Boot and board basics",
        items: [
          "Confirm power rails, clocks, reset, and console before chasing higher-level software issues.",
          "Establish a reproducible boot path: ROM/bootloader → kernel → rootfs with known good artifacts.",
          "Capture boot timing and failure modes; silent hangs are unacceptable in production devices.",
          "Document hardware revisions and which device-tree/board files apply to each.",
        ],
      },
      {
        heading: "BSP and driver readiness",
        items: [
          "Device tree or board config matches the schematic for pins, regulators, and memory maps.",
          "Critical peripherals have owners: storage, Ethernet/Wi-Fi, display/camera, sensors, watchdog.",
          "Driver interfaces are stable enough that product apps are not patching kernel internals ad hoc.",
          "Out-of-tree patches are minimized, listed, and have an upstream or maintenance plan.",
        ],
      },
      {
        heading: "Userspace platform services",
        items: [
          "Init/service model is intentional: what starts when, what restarts, and what is fatal.",
          "Partitioning and read-only root strategies support updates without corrupting config.",
          "Logging and metrics are available early enough to debug field units securely.",
          "Time sync, identity, and network bring-up behave correctly on first boot and after power loss.",
        ],
      },
      {
        heading: "Security and update path",
        items: [
          "Secure boot / verified boot story is defined for the target market, even if phased.",
          "Images are signed; update client rejects tampered or incompatible payloads.",
          "A/B or equivalent rollback exists for failed updates on customer devices.",
          "Debug access, default passwords, and unused services are removed from production images.",
        ],
      },
      {
        heading: "Production gate",
        items: [
          "Factory test hooks exist and can be disabled or authenticated after manufacturing.",
          "Build is reproducible from tagged sources with a clear Yocto/Buildroot/manifest revision.",
          "Variant differences are expressed as config overlays, not anonymous fork branches.",
          "Application teams receive a supported BSP contract: APIs, kernels, and upgrade cadence.",
        ],
      },
    ],
    closing: [
      "If application developers need tribal knowledge to boot, flash, or recover a board, the Linux platform is not done. Finish the product contract first.",
    ],
  },
];

export function getPlaybookBySlug(slug: string) {
  return playbooks.find((playbook) => playbook.slug === slug);
}

export function getPublishedPlaybooks() {
  return playbooks.filter((playbook) => playbook.status === "published");
}
