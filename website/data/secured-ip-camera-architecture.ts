import type { ArchitecturePageContent } from "@/types/architecture";

export const securedIpCameraArchitecture: ArchitecturePageContent = {
  title: "Secured IP Camera Architecture",
  seoTitle: "Secured IP Camera Block Diagram",
  seoDescription:
    "Interactive block diagram of a secured Embedded Linux IP camera: sensor and SoC, media and edge AI pipeline, secure boot and TPM trust chain, ONVIF APIs, TLS streaming, and secure OTA.",
  intro: [
    "A regulated IP camera is more than a sensor and an encoder. Security, media performance, and certification readiness have to share one coherent architecture—from silicon trust anchors to the TLS stream and field updates.",
    "Select any subsystem to inspect its role, interfaces, and security obligations. Use the flow controls to follow the data path or the boot-time trust chain.",
  ],
  defaultNodeId: "soc",
  nodes: [
    {
      id: "sensor",
      label: "Image Sensor & Optics",
      role: "Photon capture",
      layer: "hw",
      summary:
        "Lens, IR-cut, and image sensor deliver raw frames into the SoC ISP path under controlled exposure and timing.",
      details: [
        "Optics and the sensor module set field of view, low-light behavior, and mechanical packaging constraints for the enclosure.",
        "Sensor interface timing (MIPI CSI or parallel) must stay stable across temperature and cable length variants.",
        "Day/night and IR control are coordinated with the ISP so exposure and white balance remain predictable.",
      ],
      interfaces: [
        "MIPI CSI / sensor I²C control",
        "IR-cut / IR LED GPIO",
        "Mechanical lens mount & FOV calibration",
      ],
      securityNotes: [
        "Physical access to the sensor flex or debug headers can leak unencrypted raw video if the trust boundary is poorly drawn.",
        "Manufacturing test modes that unlock sensor registers must be disabled in production images.",
      ],
      x: 48,
      y: 48,
      w: 200,
      h: 88,
    },
    {
      id: "soc",
      label: "SoC · ISP · Encoder · NPU",
      role: "Compute core",
      layer: "hw",
      summary:
        "Camera SoC runs ISP, H.264/H.265 encode, optional edge AI, and hosts the Embedded Linux system.",
      details: [
        "ISP pipelines demosaic, tone-map, and stabilize frames before encode and analytics consumers.",
        "Hardware encoders produce RTSP-ready elementary streams while an NPU or DSP runs edge analytics off the CPU budget.",
        "Board variants (memory, flash, Ethernet PHY) are abstracted so one BSP can cover multiple SKUs.",
      ],
      interfaces: [
        "DDR / eMMC / NAND",
        "Ethernet / Wi‑Fi MAC",
        "UART / JTAG (debug, locked in prod)",
        "TPM / crypto engine bus",
      ],
      securityNotes: [
        "ROM and fuse configuration define whether secure boot can be enforced for the SKU.",
        "Open JTAG or UART consoles in field units undermine the rest of the cybersecurity controls.",
      ],
      x: 300,
      y: 48,
      w: 240,
      h: 88,
    },
    {
      id: "storage",
      label: "Flash · NV Storage",
      role: "Persistent state",
      layer: "hw",
      summary:
        "Boot partitions, rootfs slots, configuration, and logs live on flash with A/B or recovery layout for safe updates.",
      details: [
        "Partition layout separates bootloader, kernel, rootfs slots, and writable data so updates cannot brick recovery paths.",
        "Wear-leveling and filesystem choice matter for continuous logging and frequent config writes.",
        "Device identity material and certificates are stored with access controls, not in world-readable config files.",
      ],
      interfaces: [
        "eMMC / NAND partitions",
        "A/B rootfs slots",
        "Config & audit log volumes",
      ],
      securityNotes: [
        "Unsigned or partially written images must never become the active boot target.",
        "Sensitive keys in flash need protection via TPM sealing or equivalent hardware-backed storage.",
      ],
      x: 600,
      y: 48,
      w: 200,
      h: 88,
    },
    {
      id: "boot",
      label: "Secure Boot & TPM",
      role: "Trust anchor",
      layer: "security",
      summary:
        "ROM → bootloader → kernel → rootfs verification establishes a measured boot chain, with TPM hardening for device identity.",
      details: [
        "Each stage verifies the next image signature before handing off execution.",
        "TPM (or equivalent) can seal secrets to measured boot state so compromised firmware cannot unlock production keys.",
        "Boot policy must be consistent across hardware variants used in the same product family.",
      ],
      interfaces: [
        "OTP / fuses",
        "Boot ROM ↔ SPL / U-Boot",
        "TPM SPI / I²C",
        "Signed FIT / verified boot artifacts",
      ],
      securityNotes: [
        "Trust collapses if intermediate loaders accept unsigned payloads or if debug unlocks bypass verification.",
        "STQC / BIS-ER style audits expect evidence that the chain is enforced on production units—not only in lab builds.",
      ],
      x: 48,
      y: 180,
      w: 220,
      h: 96,
    },
    {
      id: "crypto",
      label: "Keys & Crypto Services",
      role: "Cryptographic ops",
      layer: "security",
      summary:
        "Device identity, TLS credentials, and signing verification share a controlled crypto service boundary.",
      details: [
        "Provisioning injects or generates device credentials during manufacturing with auditable records.",
        "Runtime services request signatures, MACs, and TLS material without scattering private keys across apps.",
        "Certificate rotation and CRL/OCSP policy must be defined before first field deployment.",
      ],
      interfaces: [
        "TPM / HW crypto APIs",
        "Certificate store",
        "TLS stack hooks",
        "OTA signature verify",
      ],
      securityNotes: [
        "Hardcoded shared keys across a fleet are a systemic failure—even if networking uses TLS elsewhere.",
        "Logging must never emit private keys, PSK material, or raw credential blobs.",
      ],
      x: 320,
      y: 180,
      w: 220,
      h: 96,
    },
    {
      id: "bsp",
      label: "Linux BSP & HAL",
      role: "Platform services",
      layer: "bsp",
      summary:
        "Yocto/Buildroot BSP brings up kernel, drivers, and hardware abstraction so product apps stay portable across board variants.",
      details: [
        "Device trees, pinmux, clocks, and power domains are owned here—not reinvented in each application package.",
        "Media, network, and security drivers expose stable APIs to upper layers.",
        "BSP release cadence is tied to CVE remediation and silicon errata, independent of feature apps when possible.",
      ],
      interfaces: [
        "Kernel / DTB",
        "V4L2 / encode drivers",
        "Network & storage stacks",
        "Watchdog & power management",
      ],
      securityNotes: [
        "Unpatched kernel CVEs are often the shortest path past application-level hardening.",
        "Production images disable unused drivers, debugfs exposure, and development overlayfs shortcuts.",
      ],
      x: 600,
      y: 180,
      w: 220,
      h: 96,
    },
    {
      id: "media",
      label: "Media & Edge AI Pipeline",
      role: "Vision processing",
      layer: "app",
      summary:
        "Capture → ISP → encode / analytics pipeline delivers streams and events under real-time CPU/memory budgets.",
      details: [
        "Multiple consumers (encoder, AI, snapshot, local recording) share buffers without unbounded copies.",
        "Edge AI models produce metadata events that ride alongside or instead of continuous high-bitrate video.",
        "Resource arbitration prevents analytics spikes from dropping the primary surveillance stream.",
      ],
      interfaces: [
        "V4L2 / ISP hooks",
        "Hardware encoder",
        "NPU / model runtime",
        "Event & stream publishers",
      ],
      securityNotes: [
        "Model and firmware packages for analytics must be authenticity-checked like any other field update.",
        "Privacy-sensitive analytics outputs need the same access control as live video.",
      ],
      x: 48,
      y: 330,
      w: 240,
      h: 96,
    },
    {
      id: "onvif",
      label: "ONVIF & Device APIs",
      role: "Management plane",
      layer: "app",
      summary:
        "ONVIF and companion device APIs expose discovery, streaming control, events, and configuration to VMS clients.",
      details: [
        "Profile conformance (e.g. streaming, events, media) is treated as a product requirement, not a checkbox after ship.",
        "Internal services translate ONVIF calls into BSP and media pipeline operations.",
        "Rate limiting and authentication bind management actions to authorized users and systems.",
      ],
      interfaces: [
        "ONVIF SOAP / media services",
        "RTSP session control",
        "Event subscription APIs",
        "Local admin / factory APIs",
      ],
      securityNotes: [
        "Default credentials and open discovery without authentication are classic audit failures.",
        "Management APIs are a high-value attack surface—input validation and authZ belong in the first design review.",
      ],
      x: 340,
      y: 330,
      w: 240,
      h: 96,
    },
    {
      id: "network",
      label: "Network & TLS Streaming",
      role: "Secure egress",
      layer: "edge",
      summary:
        "Ethernet/Wi‑Fi, IP stack, and TLS protect management and media sessions leaving the device.",
      details: [
        "RTSP/RTSPS or equivalent streaming paths must negotiate integrity and confidentiality appropriate to the deployment.",
        "Time sync, DNS, and firewall policy affect certificate validity and outbound management channels.",
        "Bandwidth shaping keeps multiple streams within link and encoder constraints.",
      ],
      interfaces: [
        "Ethernet / Wi‑Fi",
        "TCP/IP · TLS",
        "RTSP / media transport",
        "NTP · DNS",
      ],
      securityNotes: [
        "Cleartext credentials or streams on the LAN fail modern cybersecurity expectations for regulated cameras.",
        "Certificate pinning or managed PKI policy should be explicit for enterprise fleets.",
      ],
      x: 640,
      y: 330,
      w: 220,
      h: 96,
    },
    {
      id: "ota",
      label: "Secure OTA / Update Agent",
      role: "Field lifecycle",
      layer: "edge",
      summary:
        "Signed update packages authenticate, stage, and commit new firmware with rollback if verification or health checks fail.",
      details: [
        "Updates cover bootloader policy where allowed, kernel/rootfs slots, and optionally analytics models.",
        "Health checks after reboot confirm networking, media bring-up, and critical services before marking a slot successful.",
        "Campaign controls limit blast radius when rolling a fleet.",
      ],
      interfaces: [
        "Update package channel",
        "Signature verification (crypto)",
        "A/B slot manager",
        "Telemetry / campaign status",
      ],
      securityNotes: [
        "An unsigned or roll-forward-only updater is a remote brick-and-compromise path.",
        "Failed updates must leave a recoverable bootloader or last-known-good slot.",
      ],
      x: 300,
      y: 480,
      w: 280,
      h: 88,
    },
  ],
  edges: [
    { id: "e-sensor-soc", from: "sensor", to: "soc", modes: ["data"] },
    { id: "e-soc-media", from: "soc", to: "media", modes: ["data"] },
    { id: "e-soc-bsp", from: "soc", to: "bsp", modes: ["data"] },
    { id: "e-bsp-media", from: "bsp", to: "media", modes: ["data"] },
    { id: "e-media-onvif", from: "media", to: "onvif", modes: ["data"] },
    { id: "e-onvif-network", from: "onvif", to: "network", modes: ["data"] },
    { id: "e-media-storage", from: "media", to: "storage", modes: ["data"] },
    { id: "e-boot-soc", from: "boot", to: "soc", modes: ["trust"] },
    { id: "e-boot-crypto", from: "boot", to: "crypto", modes: ["trust"] },
    { id: "e-boot-bsp", from: "boot", to: "bsp", modes: ["trust"] },
    { id: "e-crypto-network", from: "crypto", to: "network", modes: ["trust"] },
    { id: "e-crypto-ota", from: "crypto", to: "ota", modes: ["trust"] },
    { id: "e-bsp-ota", from: "bsp", to: "ota", modes: ["trust"] },
    { id: "e-ota-storage", from: "ota", to: "storage", modes: ["trust"] },
  ],
};

export function getArchitectureNode(id: string) {
  return (
    securedIpCameraArchitecture.nodes.find((node) => node.id === id) ?? null
  );
}
