import type { ProjectCaseStudy } from "@/types/project";

export const projects = [
  {
    slug: "ai-ip-camera",
    emoji: "📷",
    title: "AI IP Camera Platform",
    company: "Honeywell",
    images: {
      hero: "/images/projects/ai-ip-camera/web-hero.jpg",
      gallery: [
        "/images/projects/ai-ip-camera/web-detail-1.jpg",
        "/images/projects/ai-ip-camera/web-detail-2.jpg",
      ],
      alt: "Open IP camera hardware showing PCB, lens module, and board-level design",
    },
    summary:
      "In-house Embedded Linux IP camera platform for regulated deployments—secure boot, TPM hardening, H.264/H.265, ONVIF, edge AI, and STQC / BIS-ER certification.",
    seoDescription:
      "AI IP camera case study: Embedded Linux (Yocto/Buildroot), secure boot, TPM, ONVIF, edge AI, and STQC / BIS-ER certification for regulated surveillance platforms.",
    overview: [
      "Led development of an indigenous Linux-based IP camera platform for enterprise and regulated surveillance deployments.",
      "The platform combined a reusable BSP, media pipeline, cybersecurity controls, edge analytics, and certification-ready update flows across hardware variants.",
    ],
    facts: [
      { label: "Domain", value: "AI Surveillance" },
      { label: "Platform", value: "Yocto / Buildroot" },
      { label: "Focus", value: "STQC & BIS-ER" },
      { label: "Team", value: "12-member cross-functional" },
    ],
    problemStatement: [
      "Build a maintainable in-house camera platform that could support multiple SoC and sensor variants without fragmenting the firmware baseline.",
      "Meet video performance, cybersecurity, ONVIF interoperability, and STQC / BIS-ER certification needs on a predictable delivery cadence.",
    ],
    role: [
      "Led a 12-member cross-functional engineering team delivering the surveillance platform.",
      "Defined scalable Hardware + Firmware + Linux BSP architecture using Yocto and Buildroot.",
      "Drove H.264/H.265 integration, ONVIF interoperability, secure boot, and TPM-based hardening.",
      "Owned DFMEA, milestone governance, and certification-readiness across subsystem leads.",
    ],
    technologies: [
      "Embedded Linux",
      "Yocto",
      "Buildroot",
      "ONVIF",
      "H.264/H.265",
      "Edge AI",
      "Secure Boot",
      "TPM",
      "OTA",
      "Novatek SoC",
    ],
    architecture: {
      description:
        "Hardware adaptation, BSP services, media/AI processing, device security, and management APIs are separated so camera variants share one product core.",
      components: [
        "Image Sensor & SoC",
        "Linux BSP",
        "Media & AI Pipeline",
        "Secure Boot / TPM",
        "ONVIF / Device APIs",
        "Secure OTA",
      ],
    },
    engineeringChallenges: [
      {
        title: "Multi-variant BSP",
        description:
          "Novatek and related camera hardware differences had to be isolated without creating independent firmware branches for every SKU.",
      },
      {
        title: "Video and analytics load",
        description:
          "Encoding, streaming, edge AI, and management services competed for constrained CPU and memory on device.",
      },
      {
        title: "Certification and cybersecurity",
        description:
          "Secure boot, vulnerability remediation, and audit evidence had to be designed into boot, update, and manufacturing flows—not added late.",
      },
    ],
    keyDecisions: [
      {
        title: "Platform-first Linux architecture",
        description:
          "Invested in a reusable Yocto/Buildroot core with explicit hardware abstraction for sensors, storage, and board variants.",
      },
      {
        title: "Secure boot with TPM hardening",
        description:
          "Architected the trust chain from ROM through bootloader, kernel, and rootfs with TPM-backed device hardening.",
      },
      {
        title: "Certification-led delivery",
        description:
          "Treated STQC and BIS-ER readiness, threat modeling, and DFMEA actions as first-class program deliverables.",
      },
    ],
    results: [
      "Delivered a reusable Linux camera foundation with ONVIF interoperability and edge AI analytics.",
      "Drove STQC and BIS-ER certification activity with zero critical audit rejections.",
      "Improved early-stage defect detection by ~25% through DFMEA-driven risk mitigation.",
      "Reduced vulnerability remediation cycle time by ~35% with structured cybersecurity workflows.",
      "Achieved >95% schedule adherence across program milestones with clearer subsystem ownership.",
    ],
    lessonsLearned: [
      "Variant management is an architecture concern, not only a build-system concern.",
      "Certification and cybersecurity constraints should shape BSP design from the first review.",
      "Structured subsystem ownership reduces escalation dependency as the team scales.",
    ],
    relatedProjects: ["industrial-iot", "smart-patch", "fire-alarm-panel"],
  },
  {
    slug: "smart-patch",
    emoji: "❤️",
    title: "Wearable Smart Patch",
    company: "Honeywell",
    images: {
      hero: "/images/projects/smart-patch/web-hero.jpg",
      alt: "Unbranded wearable smart patch on skin with wired monitoring connector",
    },
    summary:
      "Wi‑Fi–enabled rechargeable wearable for ECG, SpO2, heart rate, and temperature monitoring with secure cloud synchronization.",
    seoDescription:
      "Medical wearable smart patch case study: ESP32 Wi‑Fi firmware for ECG, SpO2, heart rate, and temperature with power optimization and secure cloud sync.",
    overview: [
      "Architected MCU-based firmware for a Wi‑Fi–enabled wearable monitoring device integrating ECG, SpO2, heart rate, and skin-temperature sensing.",
      "The product needed dependable acquisition, power-efficient recharge cycles, and secure remote synchronization for sensitive health data.",
    ],
    facts: [
      { label: "Domain", value: "Medical Devices" },
      { label: "Connectivity", value: "Wi‑Fi / MQTT" },
      { label: "Focus", value: "Power & Secure Sync" },
      { label: "Lifecycle", value: "Architecture to Validation" },
    ],
    problemStatement: [
      "Deliver continuous vitals monitoring in a compact rechargeable form factor without exhausting battery life.",
      "Provide a secure device-to-cloud data path suitable for sensitive health information and structured validation.",
    ],
    role: [
      "Architected firmware integrating biosensors with the wireless communication stack.",
      "Designed the secure Wi‑Fi synchronization framework for cloud-based monitoring.",
      "Led cross-functional coordination across hardware, firmware, and validation teams.",
      "Drove system-level risk analysis and validation planning for product readiness.",
    ],
    technologies: [
      "Embedded C",
      "ESP32-S3",
      "ESP-IDF",
      "Wi‑Fi",
      "MQTT",
      "TCP/IP",
      "ECG / SpO2",
      "Nordic",
      "OTA",
    ],
    architecture: {
      description:
        "Sensor acquisition and device services sit below a power-aware wireless stack that synchronizes buffered vitals securely to cloud monitoring services.",
      components: [
        "Biosensor Hub",
        "Acquisition Firmware",
        "Power Management",
        "Wi‑Fi / MQTT Stack",
        "Secure Sync",
        "Cloud Monitoring",
      ],
    },
    engineeringChallenges: [
      {
        title: "Wearable power budget",
        description:
          "Sampling, processing, radio activity, and recharge behavior all had to fit a constrained battery profile.",
      },
      {
        title: "Health-data integrity",
        description:
          "Connectivity gaps could not create silent record loss or ambiguous device state for clinical monitoring workflows.",
      },
      {
        title: "Cross-discipline validation",
        description:
          "Hardware sensing, firmware, wireless transport, and cloud behavior needed one traceable end-to-end test strategy.",
      },
    ],
    keyDecisions: [
      {
        title: "Power-optimized firmware",
        description:
          "Made radio and sensing duty cycles explicit so battery life and recharge behavior could be measured and improved.",
      },
      {
        title: "Secure cloud synchronization",
        description:
          "Used TCP/IP and MQTT with protected transmission for remote monitoring of sensitive vitals data.",
      },
      {
        title: "Risk-led validation",
        description:
          "Tied system-level risk analysis directly to verification planning across hardware and firmware.",
      },
    ],
    results: [
      "Delivered a Wi‑Fi wearable architecture covering ECG, SpO2, heart rate, and temperature sensing.",
      "Improved power efficiency by ~20% through firmware and duty-cycle optimization.",
      "Established a secure cloud sync path for continuous remote monitoring.",
      "Strengthened cross-functional execution across hardware, firmware, and validation.",
    ],
    lessonsLearned: [
      "Power optimization works when every subsystem owns a measurable budget.",
      "Connected medical products need end-to-end traceability, not isolated component tests.",
      "Secure sync and offline buffering must be designed together from the start.",
    ],
    relatedProjects: ["ai-ip-camera", "industrial-iot", "fire-alarm-panel"],
  },
  {
    slug: "fire-alarm-panel",
    emoji: "🔥",
    title: "Fire Alarm Panel",
    company: "Honeywell",
    images: {
      hero: "/images/projects/fire-alarm-panel/web-hero.jpg",
      alt: "Intelligent fire alarm control panel hardware for safety-critical embedded product design",
    },
    summary:
      "Cost-optimization initiative for a safety-critical fire panel—BOM reduction without compromising compliance, reliability, or certification readiness.",
    seoDescription:
      "Fire alarm panel cost-optimization case study: STM32 firmware/hardware DFMEA, schematic review, and ~10–15% BOM reduction without weakening safety compliance.",
    overview: [
      "Led the VECE cost-optimization initiative for a fire panel, analyzing hardware and firmware architecture for savings that would not weaken safety compliance.",
      "The work balanced BOM targets with certification constraints, reliability requirements, and validation planning for regulatory fire-safety standards.",
    ],
    facts: [
      { label: "Domain", value: "Fire Safety" },
      { label: "Platform", value: "STM32 MCU" },
      { label: "Focus", value: "Cost + Compliance" },
      { label: "Impact", value: "~10–15% BOM reduction" },
    ],
    problemStatement: [
      "Reduce product cost without compromising safety-critical behavior or certification posture.",
      "Remove redundant design blocks while preserving supervision, diagnostics, and regulatory evidence.",
    ],
    role: [
      "Analyzed hardware and firmware architecture for cost-reduction opportunities.",
      "Led component-level BOM optimization and schematic/firmware interaction reviews.",
      "Applied DFMEA-driven risk analysis to protect safety-critical integrity.",
      "Supported validation planning against fire-safety regulatory expectations.",
    ],
    technologies: [
      "Embedded C",
      "STM32",
      "RTOS",
      "DFMEA",
      "Schematic Review",
      "Diagnostics",
      "Certification",
      "Xpedition",
    ],
    architecture: {
      description:
        "Safety inputs feed deterministic control and event-processing services, with diagnostics and annunciation kept intact while redundant cost drivers are removed.",
      components: [
        "Detection Inputs",
        "Supervision",
        "Safety Logic",
        "Alarm Outputs",
        "Diagnostics",
        "Event Storage",
      ],
    },
    engineeringChallenges: [
      {
        title: "Cost versus safety integrity",
        description:
          "Component changes and block removal could not weaken supervision, fault handling, or essential alarm behavior.",
      },
      {
        title: "Certification constraints",
        description:
          "Savings had to remain compatible with regulatory fire-safety and reliability expectations.",
      },
      {
        title: "Hardware–firmware coupling",
        description:
          "Schematic and firmware interactions needed joint review so optimization did not create hidden failure modes.",
      },
    ],
    keyDecisions: [
      {
        title: "DFMEA before BOM cuts",
        description:
          "Used failure-mode analysis to decide which cost opportunities were acceptable for a safety-critical panel.",
      },
      {
        title: "Joint schematic and firmware review",
        description:
          "Removed redundant design blocks only where hardware and firmware behavior stayed coherent.",
      },
      {
        title: "Validation-linked savings",
        description:
          "Tied proposed changes to validation planning so compliance evidence stayed intact.",
      },
    ],
    results: [
      "Achieved ~10–15% BOM cost improvement on the fire panel architecture.",
      "Preserved safety-critical integrity through DFMEA-driven change control.",
      "Clarified hardware/firmware boundaries that were carrying redundant cost.",
      "Supported a compliance-aware path for validation and regulatory readiness.",
    ],
    lessonsLearned: [
      "Cost optimization on safety products must start from failure modes, not unit price alone.",
      "Schematic and firmware reviews catch savings that component swaps miss.",
      "Certification constraints should be treated as design inputs, not late gates.",
    ],
    relatedProjects: ["smart-patch", "industrial-iot", "ai-ip-camera"],
  },
  {
    slug: "industrial-iot",
    emoji: "🏭",
    title: "Belt Scale Integrator",
    company: "SaiAgrotel",
    images: {
      hero: "/images/projects/industrial-iot/web-hero.jpg",
      alt: "Belt scale integrator mounted on a mining conveyor for in-motion weighing and plant automation",
    },
    summary:
      "Industrial belt-scale integrator for mining conveyor belts—rate and totalized weight control, field connectivity, and dependable operation in harsh quarry environments.",
    seoDescription:
      "Belt scale integrator case study for mining conveyors: Embedded C/RTOS weighing firmware, Modbus/Ethernet plant connectivity, and harsh-environment industrial IoT.",
    overview: [
      "Delivered a belt-scale integrator used to monitor weight and rate of material transferred on mining conveyor belts, including blending control in master–slave configurations.",
      "The product had to survive outdoor conveyor installations while providing stable acquisition, local HMI control, and industrial protocol connectivity for plant systems.",
    ],
    facts: [
      { label: "Domain", value: "Mining / Conveyors" },
      { label: "Product", value: "Belt Scale Integrator" },
      { label: "Focus", value: "In-motion Weighing" },
      { label: "Environment", value: "Quarry & Plant Sites" },
    ],
    problemStatement: [
      "Measure and control conveyor material flow accurately enough for production accounting and blending, despite vibration, dust, and outdoor electrical noise.",
      "Provide a maintainable field HMI and industrial interfaces without depending on continuous cloud connectivity.",
    ],
    role: [
      "Led firmware and hardware development for the integrator and related plant-automation products.",
      "Defined sensing, control, and communication behavior for conveyor weighing and blending use cases.",
      "Drove requirements, validation, and customer-facing delivery through stage-gate execution.",
      "Supported field issues with FAE and plant teams to harden reliability after deployment.",
    ],
    technologies: [
      "Embedded C",
      "RTOS",
      "ADC / Load Cells",
      "PID Control",
      "Modbus",
      "Ethernet",
      "TCP / HTTP",
      "emWin",
      "NOR Flash",
      "PLC Interface",
    ],
    architecture: {
      description:
        "Load-cell acquisition and rate calculation sit behind a local control/HMI layer, with industrial field buses and Ethernet services for plant integration and optional remote visibility.",
      components: [
        "Load-Cell Inputs",
        "Signal Conditioning",
        "Integrator Firmware",
        "Local HMI",
        "Modbus / PLC Link",
        "Ethernet Services",
      ],
    },
    engineeringChallenges: [
      {
        title: "Harsh conveyor installations",
        description:
          "Dust, vibration, weather, and long cable runs stressed measurement integrity and enclosure reliability.",
      },
      {
        title: "Real-time weighing and blending",
        description:
          "Rate, totalization, and master–slave blending required deterministic control alongside a usable field interface.",
      },
      {
        title: "Plant integration variety",
        description:
          "Sites needed flexible Modbus, Ethernet, and PLC interfaces without fragmenting the product baseline.",
      },
    ],
    keyDecisions: [
      {
        title: "Local autonomy first",
        description:
          "Kept weighing and blending control on-device so plant operation did not depend on remote services.",
      },
      {
        title: "Industrial protocol surface",
        description:
          "Exposed Modbus/Ethernet/PLC-friendly interfaces so integrators could connect without custom one-off firmware.",
      },
      {
        title: "Field-ready HMI",
        description:
          "Designed a rugged local interface for setup, zeroing, totals, and diagnostics at the conveyor.",
      },
    ],
    results: [
      "Fielded belt-scale integrators on mining conveyor installations for weight/rate monitoring and blending control.",
      "Combined ADC acquisition, PID/control logic, and industrial connectivity in one maintainable product.",
      "Improved supportability through clearer HMI workflows and protocol integration options.",
      "Strengthened the broader plant-automation portfolio with a reusable rugged controller pattern.",
    ],
    lessonsLearned: [
      "Conveyor products must treat mechanical and electrical noise as first-class design inputs.",
      "Operators need fast local controls even when plant networks are available.",
      "Protocol flexibility reduces site customization pressure better than one rigid integration path.",
    ],
    relatedProjects: ["ai-ip-camera", "automotive-test", "custom-embedded-systems"],
  },
  {
    slug: "automotive-test",
    emoji: "🚗",
    title: "Automotive Test Systems",
    company: "Precise Technology",
    images: {
      hero: "/images/projects/automotive-test/web-hero.jpg",
      gallery: ["/images/projects/automotive-test/web-detail-1.jpg"],
      alt: "Custom test fixture and engineering workstation for automotive measurement and validation",
    },
    summary:
      "Embedded data-acquisition systems for automobile durability testing, structural analysis, and dependable engineering measurement.",
    seoDescription:
      "Automotive test systems case study: embedded data acquisition, CAN, synchronized sensors, calibration, and rugged logging for durability testing.",
    overview: [
      "The systems acquired synchronized sensor and vehicle data during durability and structural tests in demanding environments.",
      "Engineering priorities included signal integrity, deterministic sampling, rugged operation, and usable field diagnostics.",
    ],
    facts: [
      { label: "Domain", value: "Automotive Testing" },
      { label: "Platform", value: "Embedded DAQ" },
      { label: "Focus", value: "Measurement Integrity" },
      { label: "Lifecycle", value: "Custom Product Delivery" },
    ],
    problemStatement: [
      "Capture trustworthy multi-channel measurements under vibration, electrical noise, and long-duration test conditions.",
      "Synchronize sensor and vehicle-bus data while giving test engineers practical setup and diagnostic tools.",
    ],
    role: [
      "Designed embedded electronics, firmware, and system integration.",
      "Translated test-engineering needs into acquisition and storage requirements.",
      "Led prototyping, calibration, field validation, and customer delivery.",
      "Supported diagnostics and iterative improvements from real test campaigns.",
    ],
    technologies: [
      "Embedded C",
      "CAN",
      "Sensors",
      "ADC",
      "Signal Conditioning",
      "Data Logger",
      "Time Synchronization",
      "Calibration",
    ],
    architecture: {
      description:
        "Sensor and CAN inputs are timestamped through deterministic acquisition services, validated, buffered, and committed to durable storage for later analysis.",
      components: [
        "Sensors",
        "Signal Conditioning",
        "Synchronized Sampling",
        "CAN Acquisition",
        "Data Buffering",
        "Storage & Export",
      ],
    },
    engineeringChallenges: [
      {
        title: "Signal integrity",
        description:
          "Low-level sensor signals had to remain useful in noisy electrical and mechanical environments.",
      },
      {
        title: "Synchronization",
        description:
          "Independent acquisition sources needed consistent timestamps for engineering analysis.",
      },
      {
        title: "Long-duration reliability",
        description:
          "Power events, storage limits, and transient faults could not invalidate an expensive test run.",
      },
    ],
    keyDecisions: [
      {
        title: "Deterministic acquisition path",
        description:
          "Separated time-critical sampling from storage and user-interface workloads.",
      },
      {
        title: "Buffered durable logging",
        description:
          "Used bounded buffers and recoverable file structures to reduce data loss during faults.",
      },
      {
        title: "Built-in calibration",
        description:
          "Made channel configuration and calibration metadata part of each recorded dataset.",
      },
    ],
    results: [
      "Delivered dependable data acquisition for demanding automotive test workflows.",
      "Improved correlation between sensor and vehicle-bus measurements.",
      "Reduced setup ambiguity by preserving configuration and calibration context.",
      "Made field issues easier to diagnose without specialized firmware tools.",
    ],
    lessonsLearned: [
      "Measurement metadata is as important as the raw measurement.",
      "Recoverability should be designed for every boundary where data can be lost.",
      "Field usability strongly influences the value of technically accurate instrumentation.",
    ],
    relatedProjects: ["industrial-iot", "custom-embedded-systems", "ai-ip-camera"],
  },
  {
    slug: "custom-embedded-systems",
    emoji: "⚙️",
    title: "Home Automation Lighting",
    company: "NESD Labs",
    images: {
      hero: "/images/projects/custom-embedded-systems/web-hero.jpg",
      alt: "Home automation lighting prototype with mobile color control and embedded IoT hardware",
    },
    summary:
      "IoT home and landscape lighting controls with secure Azure connectivity, AI-assisted scenes, and event-driven automation across rich device features.",
    seoDescription:
      "Home automation lighting case study: Embedded C on ESP32/STM32, Azure IoT secure messaging, mobile scene control, and offline/online event automation.",
    overview: [
      "Built a connected home-automation lighting product for landscape and indoor scenes, combining embedded controllers, mobile UX, and secure cloud messaging.",
      "The platform supported rich feature sets—color/scene control, event-driven automation, offline/online operation, and Azure-secured device communication.",
    ],
    facts: [
      { label: "Domain", value: "Home Automation" },
      { label: "Cloud", value: "Azure IoT" },
      { label: "Focus", value: "Lighting + Events" },
      { label: "Mode", value: "Online / Offline" },
    ],
    problemStatement: [
      "Deliver responsive lighting and scene control for homes and landscapes without fragile cloud-only behavior.",
      "Keep device identity, messaging, and updates secure while supporting a rich set of automation features operators actually use.",
    ],
    role: [
      "Architected the embedded controller, wireless stack, and secure Azure IoT integration path.",
      "Implemented event-driven firmware for lighting scenes, schedules, and local fallback behavior.",
      "Aligned mobile color/scene UX with device capabilities and cloud messaging contracts.",
      "Prototyped, validated, and iterated the full hardware-to-cloud experience.",
    ],
    technologies: [
      "Embedded C",
      "ESP32",
      "STM32",
      "Wi‑Fi",
      "Azure IoT Hub",
      "MQTT",
      "Secure Protocols",
      "LED Control",
      "Mobile App",
      "Event Engine",
    ],
    architecture: {
      description:
        "Lighting controllers execute local scenes and events while a secure Azure IoT channel synchronizes state, commands, and telemetry with the mobile experience.",
      components: [
        "Lighting Controllers",
        "Local Event Engine",
        "Secure Device Identity",
        "Azure IoT Messaging",
        "Mobile Scene UI",
        "Diagnostics / OTA",
      ],
    },
    engineeringChallenges: [
      {
        title: "Online and offline control",
        description:
          "Scenes and lighting actions needed to remain useful when cloud connectivity dropped, then reconcile cleanly when it returned.",
      },
      {
        title: "Secure cloud messaging",
        description:
          "Device identity, encrypted transport, and trusted command paths had to be designed in—not bolted on after the prototype worked.",
      },
      {
        title: "Feature richness vs. reliability",
        description:
          "AI-assisted scenes and event rules expanded the product surface while still requiring predictable embedded behavior.",
      },
    ],
    keyDecisions: [
      {
        title: "Event-driven local core",
        description:
          "Kept scene and lighting logic on-device so automation stayed responsive independent of WAN quality.",
      },
      {
        title: "Azure-secured device channel",
        description:
          "Used Azure IoT secure protocols for authenticated command/telemetry exchange with the cloud and apps.",
      },
      {
        title: "Mobile-first scene UX",
        description:
          "Exposed color and scene controls that mapped directly to firmware capabilities for fast user feedback.",
      },
    ],
    results: [
      "Delivered a working home/landscape lighting IoT prototype with mobile color control and embedded actuation.",
      "Established secure Azure IoT messaging alongside local event-driven automation.",
      "Supported a rich feature set spanning scenes, events, and online/offline operation.",
      "Created a reusable pattern for connected lighting products from hardware through cloud UX.",
    ],
    lessonsLearned: [
      "Home automation wins when local control stays fast and cloud features stay optional.",
      "Secure identity and messaging must be part of the first architecture review.",
      "Rich scene/event features need clear firmware contracts or mobile UX drifts from reality.",
    ],
    relatedProjects: ["industrial-iot", "smart-patch", "ai-ip-camera"],
  },
] satisfies ProjectCaseStudy[];

export type ProjectSlug = (typeof projects)[number]["slug"];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
