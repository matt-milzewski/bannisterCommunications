const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const {
  site,
  towns,
  escapeHtml,
  analyticsHead,
  navHtml,
  footerHtml,
  trustStripHtml,
  localBusinessLd,
  breadcrumbLd,
  faqLd,
  loadProjects,
  loadReviews,
  projectsForTown,
  projectsForService,
  renderProjectSection,
  renderReviewSection,
  injectIntoStatic,
  STATIC_CURRENT,
} = require("./partials");

const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "_site");
const dataPath = path.join(root, "data", "cmsBlogPosts.json");

const copyExcludes = new Set([
  ".git",
  ".github",
  "_site",
  "content",
  "data",
  "docs",
  "infra",
  "node_modules",
  "scripts",
]);

const fileExcludes = new Set([
  "package.json",
  "package-lock.json",
  "server.log",
  "test.html",
  "new_logo.PNG",
  "Craig.png",
  "active_deterrence_system.jpg",
  "gate_keeper.jpg",
  "Home_Safety_connected.jpg",
  "CHANGED_URLS.md",
  "TRAFFIC_BASELINE.md",
  "README.md",
]);

/* ============================================================ services */

const servicePages = [
  {
    slug: "cctv-installation.html",
    title: "CCTV Installation Maryborough, Hervey Bay & Gympie",
    description:
      "CCTV installation for Maryborough, Hervey Bay and Gympie homes, businesses and rural properties. Smart detection and phone viewing. Call 0416 945 872.",
    name: "CCTV and Security Camera Installation",
    short: "CCTV Installation",
    quoteService: "CCTV Installation",
    keywords: ["cctv", "camera", "nvr", "cameras"],
    eyebrow: "CCTV designed around your property",
    heading: "CCTV Installation Across Maryborough, Hervey Bay & Gympie",
    intro:
      "Bannister Communications designs and installs CCTV systems for homes, shops, offices, sheds, farms and worksites across Maryborough, Hervey Bay and Gympie. Every system is planned around the property, the areas that matter and how you want to review footage.",
    image: "/assets/images/HLIK-4286TH2-AI-KITPIC-SQ-500x500.webp",
    imageAlt: "HiLook CCTV camera and recorder system installed by Bannister Communications",
    h2Benefits: "What a Well-Planned CCTV System Gives You",
    h2Scope: "Planning, Cabling and Handover for Your CCTV Install",
    h2Local: "CCTV Installers for Maryborough, Hervey Bay and Gympie",
    h2Related: "Pair CCTV With 4G Cameras, Alarms and Wireless Links",
    h2Cta: "Get a CCTV Quote for Your Property",
    benefits: [
      ["Clear evidence", "High-resolution cameras, night vision and correctly planned viewing angles help capture usable footage rather than simply adding more cameras."],
      ["Smarter alerts", "Human and vehicle detection can reduce unnecessary notifications while keeping you informed about activity around the property."],
      ["Simple remote viewing", "We configure phone access, recording and playback, then show you how to use the system before the job is complete."],
    ],
    included: [
      "On-site assessment of entry points, access routes and camera positions",
      "HiLook, Hikvision and PSA Centrii camera options selected for the site",
      "NVR recording, app access and notification setup",
      "Night-view, playback and network testing",
      "Tidy installation and practical system handover",
      "Maintenance, upgrades and fault diagnosis for existing systems",
    ],
    hikvision: true,
    questions: [
      ["How many security cameras does my property need?", "It depends on entrances, blind spots, lighting and the evidence you need to capture. We assess the property first and recommend coverage rather than selling a fixed camera count."],
      ["Can I view my CCTV from my phone in Maryborough, Hervey Bay or Gympie?", "Yes. Compatible systems provide live viewing, playback and alerts through a phone app on your own device, over wifi or mobile data. We set it up and explain the controls during handover."],
      ["Do you install CCTV on rural properties around Gympie and the Fraser Coast?", "Yes. We assess sheds, gates, driveways and remote areas, and use 4G solar cameras or point-to-point wireless links where conventional cabling is impractical."],
      ["Can you upgrade an existing camera system?", "Often, yes. We inspect the recorder, cameras, cabling and network before recommending repair, expansion or replacement, and usually reuse cabling that is still sound."],
    ],
  },
  {
    slug: "4g-solar-cameras.html",
    title: "4G & Solar Security Cameras | Maryborough, Hervey Bay, Gympie",
    description:
      "4G solar security cameras for farms, gates, sheds and building sites with no wifi or power. Installed in Maryborough, Hervey Bay and Gympie. Call 0416 945 872.",
    name: "4G and Solar Security Camera Installation",
    short: "4G Camera Installation",
    quoteService: "4G / Solar Camera",
    keywords: ["4g", "solar", "sim", "solguard", "sol guard"],
    eyebrow: "No wifi or mains power needed",
    heading: "4G Solar Security Cameras for Farms, Gates and Remote Sites",
    intro:
      "A 4G solar camera runs on its own solar panel and connects through the mobile network, so it works where there is no wifi, no internet and no power. Bannister Communications installs 4G security cameras across Maryborough, Hervey Bay, Gympie and the wider Fraser Coast for farm gates, machinery sheds, building sites, holiday homes, boat sheds and pump stations.",
    image: "/assets/images/psa-solguard-360-4g-camera.webp",
    imageAlt: "PSA Centrii SolGuard 360 4G solar pan and tilt security camera",
    h2Benefits: "Why 4G Solar Cameras Suit Rural Fraser Coast Properties",
    h2Scope: "How We Install a 4G Solar Camera",
    h2Local: "4G Camera Installers for Maryborough, Hervey Bay and Gympie",
    h2Related: "Combine 4G Cameras With Wired CCTV and Wireless Links",
    h2Cta: "Get a 4G Camera Quote",
    benefits: [
      ["Works almost anywhere", "If there is mobile coverage, the camera can send live view and alerts to your phone. No wifi, internet connection or trenching required."],
      ["Solar powered", "A solar panel keeps the built-in battery topped up, so the camera keeps running without mains power or a cable back to the house."],
      ["Deters as well as records", "A built-in siren, spotlight and two-way audio let you warn off intruders in real time instead of just watching the footage afterwards."],
    ],
    included: [
      "Mobile signal test at the actual mounting point before we commit",
      "Mounting on a pole, shed, fence or building with the solar panel angled for full sun",
      "SIM and data activation, app setup on your phone and alert zones",
      "Human and vehicle detection tuned to cut false alerts from animals and trees",
      "Recording to microSD card or cloud, set up the way you want to review footage",
      "Handover covering live view, pan and tilt, playback, siren and two-way talk",
    ],
    feature: {
      eyebrow: "Featured camera",
      title: "PSA Centrii SolGuard 360° 4G PT Camera",
      code: "CENSLPTCAM-4G",
      image: "/assets/images/psa-solguard-360-4g-camera.webp",
      imageAlt: "PSA Centrii SolGuard 360 4G camera with solar panel and twin antennas",
      intro:
        "Our go-to camera for remote sites. It pans and tilts to cover a whole yard, gate or laydown area from one position, and runs on its own solar panel and battery.",
      specs: [
        ["Connection", "4G on the Telstra, Optus and Vodafone networks. No wifi required."],
        ["Video", "2K+ (2560 × 1440) with colour night vision up to 10 m"],
        ["Coverage", "355° pan, 70° tilt, 6x digital zoom and motion tracking"],
        ["Smart detection", "Human and vehicle detection with custom activity zones"],
        ["Deterrence", "Built-in siren and spotlight, plus two-way audio"],
        ["Power", "Built-in 9,200 mAh battery charged by a 5 W solar panel"],
        ["Storage", "microSD card up to 256 GB, or cloud recording"],
        ["Weather rating", "IP65, rated for -20°C to 50°C"],
      ],
      note:
        "The first 30 days of 4G data are included. After that the camera runs on a CloudSIM data subscription, and we explain the plan options before you buy.",
    },
    questions: [
      ["Do 4G security cameras need wifi or internet?", "No. A 4G camera has its own SIM and connects through the mobile network, so it works at a farm gate, building site or shed with no internet connection at all."],
      ["Are there ongoing costs with a 4G camera?", "Yes, a small one. The camera needs a mobile data plan to send video to your phone. The PSA SolGuard 4G includes the first 30 days of data, then runs on a CloudSIM subscription. We go through the options before installing."],
      ["What if mobile coverage is weak at my property?", "We test the signal at the mounting point first. If coverage is marginal we look at a better position, or link a standard camera back to the house with a point-to-point wireless link instead."],
      ["Will a solar camera keep running through cloudy weather?", "The battery carries the camera through nights and overcast days, and the panel recharges it when the sun returns. We angle the panel for the most sun and avoid shaded spots, which matters most in winter."],
      ["Can I put a 4G camera on a building site in Hervey Bay or Gympie?", "Yes. 4G solar cameras suit building sites, vacant blocks and temporary sites because they need no power or internet and can be moved when the job finishes."],
    ],
  },
  {
    slug: "alarm-systems.html",
    title: "Alarm Systems Maryborough & Hervey Bay | Bannister",
    description:
      "Alarm system installation for Maryborough, Hervey Bay and Gympie homes and businesses. Wireless sensors and smartphone control. Call 0416 945 872.",
    name: "Alarm System Installation",
    short: "Alarm Installation",
    quoteService: "Alarm Systems",
    keywords: ["alarm", "sensor", "siren", "pir", "keypad"],
    eyebrow: "Detection that fits the way you use the property",
    heading: "Alarm System Installation for Fraser Coast Homes & Businesses",
    intro:
      "Bannister Communications installs practical alarm systems across Maryborough, Hervey Bay and Gympie. We match sensors, sirens and controls to the building so the system is straightforward to arm, manage and live with every day.",
    image: "/assets/images/dual_communication.jpg",
    imageAlt: "PSA Centrii wireless alarm system with dual communication",
    h2Benefits: "What a Properly Fitted Alarm System Does",
    h2Scope: "How a Fraser Coast Alarm Install Works",
    h2Local: "Alarm Installers for Maryborough, Hervey Bay and Gympie",
    h2Related: "Layer Your Alarm With CCTV and Access Control",
    h2Cta: "Get an Alarm System Quote",
    benefits: [
      ["Flexible protection", "Door, window and motion sensors can be positioned around the real access points and risk areas of your home or business."],
      ["Useful notifications", "Compatible systems can provide smartphone control and alerts without turning the alarm into another complicated piece of technology."],
      ["Layered security", "Alarms can work alongside CCTV, active deterrence cameras, intercoms and access control for a more complete system."],
    ],
    included: [
      "Property assessment and sensor planning",
      "Wireless alarm options for difficult-to-cable Queenslanders and older buildings",
      "Door, window and movement detection",
      "Sirens, keypads and compatible phone controls",
      "Integration options with cameras and active deterrence",
      "Testing, user setup and clear handover",
    ],
    questions: [
      ["Are wireless alarm systems reliable in older Maryborough homes?", "A professionally planned wireless system is a strong option for existing homes and heritage buildings where new cabling would be disruptive. We assess signal conditions and sensor placement before installation."],
      ["Can an alarm send alerts to my phone?", "Compatible systems send notifications and allow remote arming and disarming through a smartphone app. Available features depend on the equipment and communication setup selected."],
      ["Can an alarm work with my CCTV cameras?", "Yes. Cameras, alarms and active deterrence can be designed as complementary layers so you can detect activity and then review what happened."],
      ["Do you install alarms for commercial properties on the Fraser Coast?", "Yes. We work with homes, shops, offices, sheds and other commercial or rural sites throughout Maryborough, Hervey Bay and Gympie."],
    ],
  },
  {
    slug: "cctv-maintenance.html",
    title: "CCTV Maintenance & Servicing | Maryborough & Hervey Bay",
    description:
      "CCTV maintenance, servicing and repairs for Fraser Coast businesses and homes. Health checks, cleaning, firmware and fault finding. Call 0416 945 872.",
    name: "CCTV Maintenance and Servicing",
    short: "CCTV Servicing",
    quoteService: "Maintenance/Upgrades",
    keywords: ["maintenance", "service", "repair", "upgrade", "firmware"],
    eyebrow: "Footage you can rely on when you need it",
    heading: "CCTV Maintenance, Servicing & Repairs on the Fraser Coast",
    intro:
      "Most CCTV problems are found at the worst possible time: right after an incident, when a camera turns out to be fogged, misaligned or not recording. Bannister Communications services, repairs and upgrades CCTV systems for businesses, schools, body corporates and homes across Maryborough, Hervey Bay and Gympie, including systems we did not install.",
    image: "/assets/images/cctv-maintenance-technician.webp",
    imageAlt: "Technician servicing a CCTV recorder and network rack during a maintenance visit",
    h2Benefits: "Why Regular CCTV Maintenance Matters for Fraser Coast Businesses",
    h2Scope: "What a CCTV Service Visit Covers",
    h2Local: "CCTV Servicing in Maryborough, Hervey Bay and Gympie",
    h2Related: "Upgrade, Expand or Add Deterrence",
    h2Cta: "Book a CCTV Service",
    benefits: [
      ["Recording you can trust", "We confirm every camera is recording, retention is long enough and footage can actually be exported when police or insurers ask for it."],
      ["A clear picture, day and night", "Salt air, dust, spider webs and sun damage degrade lenses and housings. Cleaning and re-aiming restores usable images."],
      ["Fewer surprises", "Failing hard drives, old firmware and tired power supplies are picked up before they cause a gap in footage."],
    ],
    included: [
      "Check every camera is online, recording and on the right schedule",
      "Clean lenses and housings, and check seals, brackets and cable entries",
      "Re-aim cameras and adjust detection zones and night settings",
      "Test recorder hard drive health and recording retention",
      "Update recorder and camera firmware and review passwords",
      "Test remote viewing, alerts and footage export",
      "Written summary of faults found and recommended fixes",
    ],
    extra: `
      <section class="detail-benefits">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">For businesses</p>
            <h2>Scheduled CCTV Maintenance for Fraser Coast Businesses</h2>
            <p>Shops, schools, body corporates, yards and offices can book regular service visits so the system is checked before it is needed, not after. We work out a schedule that suits the site, whether that is yearly, six-monthly or quarterly for coastal and high-risk sites.</p>
          </div>
          <div class="detail-card-grid">
            <article class="detail-card">
              <h3>Free CCTV maintenance checklist</h3>
              <p>Want to keep an eye on things between visits? Our checklist covers the quick checks any business can do in ten minutes.</p>
              <a href="/blog/cctv-maintenance-checklist-small-businesses/">Read the CCTV maintenance checklist</a>
            </article>
            <article class="detail-card">
              <h3>Any brand, any installer</h3>
              <p>We service Hikvision, HiLook, PSA Centrii and most other brands, and will tell you honestly whether a system is worth repairing or due for an upgrade.</p>
              <a href="/cctv-installation.html">See CCTV upgrades and installs</a>
            </article>
            <article class="detail-card">
              <h3>Fault finding and repairs</h3>
              <p>Cameras offline, recorder beeping or app not connecting? We diagnose the actual cause before replacing anything.</p>
              <a href="/contact.html?service=Maintenance%2FUpgrades" data-track="quote_click" data-track-label="maintenance_fault">Report a fault</a>
            </article>
          </div>
        </div>
      </section>`,
    questions: [
      ["How often should CCTV be serviced?", "For most businesses a service every 6 to 12 months is sensible. Sites near the water, dusty yards and systems that matter for insurance benefit from more frequent checks. We can set up a regular schedule."],
      ["Do you service CCTV systems installed by someone else?", "Yes. We service most brands, including Hikvision, HiLook and PSA Centrii, and will tell you honestly whether a system is worth repairing."],
      ["My cameras have stopped recording. Can you help?", "Yes. Common causes are a failed hard drive, a power supply fault, a network change or a firmware issue. We find the cause before replacing anything."],
      ["Is there a CCTV maintenance checklist I can use myself?", "Yes. Our free CCTV maintenance checklist for small businesses covers the basic checks you can do yourself between professional service visits."],
    ],
  },
  {
    slug: "point-to-point-wireless.html",
    title: "Point-to-Point Wireless Links | Maryborough & Fraser Coast",
    description:
      "Point-to-point wireless links connecting sheds, workshops, gates and second buildings to your network. Fraser Coast and Gympie installer. Call 0416 945 872.",
    name: "Point-to-Point Wireless Link Installation",
    short: "Wireless Link Installation",
    quoteService: "Point-to-Point Wireless Link",
    keywords: ["wireless", "point-to-point", "link", "bridge"],
    eyebrow: "Network where the cable can't go",
    heading: "Point-to-Point Wireless Links for Fraser Coast & Gympie Properties",
    intro:
      "A point-to-point wireless link is a pair of outdoor radios that beam your network from one building to another. Bannister Communications installs Hikvision wireless bridges across Maryborough, Hervey Bay and Gympie to connect sheds, workshops, granny flats, gates and remote cameras without trenching a cable across the property.",
    image: "/assets/images/hikvision-point-to-point-wireless-bridge.webp",
    imageAlt: "Pair of Hikvision outdoor point-to-point wireless bridge radios",
    h2Benefits: "Why a Wireless Link Beats Trenching Cable",
    h2Scope: "Planning and Aligning a Wireless Link on Your Property",
    h2Local: "Wireless Link Installers for Maryborough, Hervey Bay and Gympie",
    h2Related: "Put Cameras and Network Gear at the Far End",
    h2Cta: "Get a Wireless Link Quote",
    benefits: [
      ["No trenching", "A link can span a paddock, driveway or car park without digging up concrete, lawns or roads to lay cable."],
      ["CCTV at the far end", "Cameras on a shed, gate or yard send footage back to the recorder in the house or office, so everything lives in one app."],
      ["Stable and dedicated", "Correctly aligned outdoor bridges give a dedicated connection instead of stretching home wifi well past its limits."],
    ],
    included: [
      "Line-of-sight check between both ends, including trees and rooflines",
      "Hikvision outdoor wireless bridges and mounting hardware",
      "Weatherproof cabling and PoE power at each end",
      "Alignment and throughput testing",
      "Network setup so cameras, wifi and devices work at the far building",
      "Links for sheds, granny flats, workshops, gates, pumps and site offices",
    ],
    questions: [
      ["How far can a point-to-point wireless link reach?", "It depends on the radios and a clear line of sight between the two ends. Short links across a yard or car park are straightforward, and with the right equipment a link can run for several kilometres. We check the path before quoting."],
      ["Can I get internet from my Gympie house to a shed or granny flat?", "Yes, as long as there is a clear line of sight and power at both ends. The link carries your existing internet connection to the second building, where we can add wifi or network points."],
      ["Can a wireless link carry CCTV footage?", "Yes, and it is one of the most common uses. Cameras at a gate, yard or shed send footage across the link to the recorder, so you view everything in one app."],
      ["Do you install Starlink or supply internet plans?", "No. We don't install Starlink or sell internet services. A wireless link extends the connection you already have to another building on your property."],
    ],
  },
  {
    slug: "wifi-installation.html",
    title: "WiFi Installation | Maryborough, Hervey Bay & Gympie",
    description:
      "Professional WiFi installation with Ruijie Reyee access points for homes, businesses, sheds and workshops. Fraser Coast and Gympie. Call 0416 945 872.",
    name: "Professional WiFi Installation",
    short: "WiFi Installation",
    quoteService: "WiFi Installation",
    keywords: ["wifi", "wi-fi", "access point", "ruijie", "reyee", "wireless network"],
    eyebrow: "Reliable WiFi. Better coverage. Faster connections.",
    heading: "Professional WiFi Installation in Maryborough, Hervey Bay & Gympie",
    intro:
      "Tired of slow WiFi, dropped connections or dead zones around your property? Bannister Communications designs and installs reliable wireless networks for homes, businesses, sheds, workshops and commercial properties across Maryborough, Hervey Bay and Gympie. We use quality Ruijie Reyee WiFi access points, positioned and configured so you get strong coverage where you actually need it.",
    image: "/assets/images/ruijie-reyee-wifi-access-point.webp",
    imageAlt: "Ruijie Reyee ceiling-mount WiFi access point",
    h2Benefits: "What Professionally Installed WiFi Gives You",
    h2Scope: "Our WiFi Services",
    h2Local: "WiFi Installers for Maryborough, Hervey Bay and Gympie",
    h2Related: "Extend Your Network Further",
    h2Cta: "Need Better WiFi Coverage?",
    benefits: [
      ["No more dead zones", "Access points are placed around the building, rather than relying on one router in a corner, so the bedrooms, office, back deck and shed all get a usable signal."],
      ["Stable, seamless connections", "Devices move between access points as you walk around the property, so video calls, streaming and cameras stay connected."],
      ["Designed around your property", "We look at the building layout, wall materials, outbuildings and how you use each space before recommending how many access points you need and where they go."],
    ],
    included: [
      "Residential WiFi installations",
      "Business and commercial WiFi networks",
      "Ruijie Reyee access point installation and configuration",
      "Indoor and outdoor WiFi coverage",
      "Shed, workshop and garage WiFi",
      "Extended coverage for large and acreage properties",
      "Wireless network upgrades",
      "Network cabling and configuration",
      "WiFi troubleshooting and maintenance",
    ],
    extra: `
      <section class="detail-benefits">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Quality equipment</p>
            <h2>Why We Use Ruijie Reyee Access Points</h2>
            <p>Ruijie Reyee offers modern wireless networking technology built for reliable connectivity, flexible network management and room to grow. It suits a single home just as well as an office, shop or multi-building rural property.</p>
          </div>
          <div class="detail-card-grid">
            <article class="detail-card">
              <h3>One network, every building</h3>
              <p>Need WiFi in a shed or granny flat away from the house? We can carry the network there with cabling or a <a href="/point-to-point-wireless.html">point-to-point wireless link</a> and add an access point at the far end.</p>
            </article>
            <article class="detail-card">
              <h3>Locally owned and licensed</h3>
              <p>Bannister Communications is a locally owned, licensed security and communications provider based in Maryborough, with friendly local service before and after the install.</p>
            </article>
            <article class="detail-card">
              <h3>Free site inspection</h3>
              <p>We walk the property, check where coverage drops out and give you a clear quote for a WiFi setup that fits.</p>
              <a href="/contact.html?service=WiFi%20Installation" data-track="quote_click" data-track-label="wifi_site_inspection">Book a free site inspection</a>
            </article>
          </div>
        </div>
      </section>`,
    questions: [
      ["Why is my WiFi slow in some rooms?", "A single router struggles to cover a whole home, especially through brick, tiled or older Queenslander walls, or out to a deck or shed. Adding professionally placed access points spreads strong coverage across the property."],
      ["Are access points better than WiFi extenders?", "Usually, yes. Extenders often halve the speed and create separate networks. Access points connected back to your network give consistent speed and let devices move around the property without dropping out."],
      ["Can you get WiFi to my shed, workshop or garage?", "Yes. We install indoor and outdoor access points and can run cabling or a wireless link to outbuildings, so the shed or workshop has a reliable connection."],
      ["Do you install WiFi for businesses?", "Yes. We install WiFi networks for offices, shops, workshops and commercial properties across Maryborough, Hervey Bay and Gympie, with secure configuration to suit how the business works."],
      ["Do you supply the internet connection?", "No. We design and install the WiFi network that carries your existing internet connection around the property."],
    ],
  },
  {
    slug: "data-cabling-antennas.html",
    title: "TV Antenna Installation & Data Cabling | Maryborough & Hervey Bay",
    description:
      "TV antenna installation, data cabling and network points across Maryborough, Hervey Bay and Gympie. Tidy, tested connections. Call 0416 945 872.",
    name: "TV Antenna and Data Cabling Installation",
    short: "Cabling & Antenna Work",
    quoteService: "TV and Antenna Installation",
    keywords: ["cabling", "cat6", "cat 6", "antenna", "network point", "data point", "tv"],
    eyebrow: "Reliable connections, every time",
    heading: "TV Antenna Installation & Data Cabling in Maryborough and Hervey Bay",
    intro:
      "Bannister Communications installs and troubleshoots TV antennas, data cabling and network points across Maryborough, Hervey Bay and Gympie. We diagnose the connection first, plan a tidy route and test the result before handover.",
    image: "/assets/images/tv-antenna-data-cabling.webp",
    imageAlt: "TV antenna installation and data cabling by Bannister Communications",
    h2Benefits: "What Tidy, Tested Cabling and Antennas Give You",
    h2Scope: "Planning Cable Routes and Antenna Work in Older Homes",
    h2Local: "Antenna and Cabling Installers for Maryborough, Hervey Bay and Gympie",
    h2Related: "Cabling That Supports Your Cameras and Network",
    h2Cta: "Get a TV Antenna or Cabling Quote",
    benefits: [
      ["Clearer TV reception", "Antenna alignment, outlets, cabling and signal levels are assessed so the real cause of pixelating or missing channels gets fixed."],
      ["Dependable wired networks", "Cat 6 cabling and correctly positioned network points give offices, cameras, access points and connected equipment a stable foundation."],
      ["Tidy practical work", "Cable routes and equipment positions are planned around how the building is used, with every connection tested before completion."],
    ],
    included: [
      "TV antenna installation, alignment and fault finding",
      "Additional TV outlets and cable replacement",
      "Cat 6 data cabling and network points",
      "Cabling for cameras, access points and communications equipment",
      "Home, commercial and rural network improvements",
      "Testing and clear labelling where appropriate",
    ],
    questions: [
      ["Why is my TV picture pixelating in Maryborough or Hervey Bay?", "Possible causes include antenna alignment, damaged cabling, weak or excessive signal levels, poor connections or local interference. Testing identifies the actual fault."],
      ["Can you add another TV point?", "Yes. We run new coaxial cable to the room, fit the outlet and check the signal level so the extra TV gets a clean picture."],
      ["Is wired data cabling better than wifi?", "They solve different problems. Wired connections give fixed equipment a stable backbone, while wifi gives mobility. Most good networks use both."],
      ["Can you add a network point for a camera or access point?", "Yes. We assess the cable route and connection requirements for cameras, wireless access points and other network equipment."],
    ],
  },
];

/** Old URLs that now live somewhere else. Each gets a noindex redirect stub in
 * the build; the real 301 lives in infra/cloudfront-redirects.js. */
const movedPages = {
  "starlink-wireless.html": "/point-to-point-wireless.html",
};

/* =============================================================== towns */

const townPages = [
  {
    slug: "maryborough.html",
    name: "Maryborough",
    region: "the Fraser Coast",
    distance: "",
    title: "Security Systems & CCTV Maryborough | Local Installer",
    metaDescription:
      "Maryborough CCTV, alarm, 4G camera and data cabling installation from a local, licensed installer with 25+ years' experience. Call 0416 945 872.",
    h1: "CCTV, Alarms & Security Systems in Maryborough",
    community: `
      <section class="detail-scope community-section">
        <div class="container detail-scope__grid">
          <div>
            <p class="eyebrow">Part of the Maryborough community</p>
            <h2>Proud Sponsor of the Maryborough Bears</h2>
            <p>Bannister Communications is a proud sponsor of the Maryborough Bears Australian Football Club for the 2027 AFL Wide Bay season. Backing local footy is one way we support the town we have called home for more than 25 years. <a href="/about.html#community">Read more about our community support</a>.</p>
          </div>
          <figure class="community-logo community-logo--small">
            <img src="/assets/images/maryborough-bears-afc-logo-240.webp" alt="Maryborough Bears Australian Football Club logo" width="240" height="240" loading="lazy" decoding="async">
          </figure>
        </div>
      </section>`,
    image: "/assets/images/home-safety-connected.webp",
    lead:
      "Maryborough is home for Bannister Communications. Craig Bannister has lived and worked here for more than 25 years, and most weeks the van never leaves the Fraser Coast. We install and maintain CCTV, alarm systems, 4G solar cameras, point-to-point wireless, data cabling and TV antennas for Maryborough homes, businesses, sheds and rural blocks — with the short response times and after-install support that only a local installer can give.",
    suburbs: [
      "Maryborough CBD", "Granville", "Tinana", "Maryborough West", "Aldershot", "Oakhurst",
      "Bidwill", "St Helens", "Tiaro", "Howard", "Torbanlea", "Bauple",
    ],
    suburbNote:
      "That covers the city and the surrounding Fraser Coast towns we work in most weeks. If your address is not listed, call — we almost certainly still get there.",
    considerationsHeading: "What to Think About for a Maryborough Installation",
    considerations: [
      ["Heritage homes and older wiring",
        "Maryborough has one of the best-preserved 19th-century streetscapes in Queensland, and a lot of our residential work is in genuine Queenslanders and post-war homes around the CBD, Granville and Tinana. Older homes mean tight roof spaces, brittle wiring, VJ walls you do not want to cut into, and switchboards that predate modern safety switches. We route cameras and sensors with as little disruption to the building fabric as possible, use existing cavities and eaves lines, and flag anything electrical that a licensed electrician should look at before we go further."],
      ["Rural blocks, sheds and second dwellings",
        "Plenty of Maryborough addresses come with acreage, a machinery shed, a granny flat or a pump a long way from the house. Those jobs are about distance and power — getting a reliable connection, and where needed footage, back to the house without trenching hundreds of metres of cable. Point-to-point wireless links, 4G solar cameras and a properly planned network make it work."],
      ["Industrial estate and highway businesses",
        "We look after businesses in the Maryborough industrial area and along the Bruce Highway — yards, workshops, transport depots and retail. Commercial jobs need coverage of gates, loading areas and till points, footage that holds up if it is ever needed for an insurance claim or police, and often access control so you know who opened up."],
    ],
    servicesHeading: "Security & Communications Services in Maryborough",
    wiredWirelessQ: "Wired or wireless cameras for a heritage Maryborough home?",
    wiredWirelessA:
      "In an older Maryborough home we usually run wired cameras where a cable can go through an existing cavity or along the eaves — it is the most reliable option and there is no battery to replace up a ladder. Where the building fabric makes cabling invasive, such as solid VJ walls or no roof access over an extension, a well-placed wireless or solar camera avoids cutting into the house. We will walk the property and tell you which parts suit which.",
    projectKeyword: null,
    faqExtra: [],
  },
  {
    slug: "hervey-bay.html",
    name: "Hervey Bay",
    region: "the Fraser Coast",
    distance: "about 35 minutes from our Maryborough base",
    title: "Security Cameras & Security Systems Hervey Bay | CCTV Installer",
    metaDescription:
      "Security cameras, CCTV and security systems installed in Hervey Bay for homes, businesses, schools and body corporates. Free quotes. Call 0416 945 872.",
    h1: "Security Cameras, CCTV & Security Systems in Hervey Bay",
    image: "/assets/images/home-safety-connected.webp",
    lead:
      "Bannister Communications installs and services security cameras, CCTV, alarm systems and 4G solar cameras for homes, businesses and schools right across Hervey Bay. Craig Bannister is based in Maryborough, about 35 minutes from the Esplanade, and has worked on Fraser Coast properties for more than 25 years. Every job is quoted and designed around your property — the entry points that matter, the way you want to review footage, and the conditions the equipment has to survive close to the water.",
    suburbs: [
      "Pialba", "Scarness", "Torquay", "Urangan", "Point Vernon", "Urraween", "Kawungan",
      "Wondunna", "Eli Waters", "Craignish", "Dundowran Beach", "Booral", "River Heads",
      "Burrum Heads", "Toogoom",
    ],
    suburbNote:
      "We cover the whole of Hervey Bay and the nearby Burrum and Booral coast. Call to confirm timing for your street.",
    considerationsHeading: "What to Think About for a Hervey Bay Installation",
    considerations: [
      ["Salt air and coastal corrosion",
        "Hervey Bay's sea air is hard on hardware. Camera housings, screws, brackets and cable glands that would last a decade inland can pit and seize within a couple of years a few streets back from the water in Torquay, Scarness, Point Vernon and Urangan. We specify marine-grade or powder-coated housings, stainless fixings and properly sealed cable entries for coastal installs, and we run through a simple wipe-down routine at handover so the cameras keep a clear picture."],
      ["Holiday lets and body corporate properties",
        "A large share of Hervey Bay housing is holiday rental, unit blocks and body-corporate managed. Those jobs have their own requirements — common-property coverage that respects unit privacy, footage access for a manager who is not on site, and systems a cleaner or caretaker can arm without a training session. We have set up shared and multi-tenant systems around Urangan and Torquay and can work with your body corporate or letting agent."],
      ["Businesses, schools and commercial sites",
        "Hervey Bay's shops, offices, workshops, schools and clubs need more than a few cameras on the eaves. Commercial security systems cover car parks, loading areas, tills and entrances, keep footage long enough for insurers and police, and often pair cameras with an alarm or active deterrence. We design commercial systems around how the site actually runs and can schedule regular maintenance visits so the system is checked before it is needed."],
      ["A phone-first, retiree-friendly setup",
        "Many of our Hervey Bay customers are retired and want one thing above all: open an app, see the front door, the caravan or the garage, wherever they are. We set the app up on your device, not just ours, show you how live view, playback and alerts work, and leave written notes. If someone changes it later, you can still call us."],
    ],
    servicesHeading: "Security & Communications Services in Hervey Bay",
    wiredWirelessQ: "Wired or wireless cameras for a coastal Hervey Bay property?",
    wiredWirelessA:
      "Close to the water we lean wired wherever the cable run is practical — a wired camera has no battery to fail, and a sealed cable entry keeps salt air out of the electronics. Wireless and 4G solar cameras still have their place for a back fence, a boat shed or a spot with no power, and we will tell you honestly which parts of your property suit which.",
    projectKeyword: null,
    faqExtra: [],
  },
  {
    slug: "gympie.html",
    name: "Gympie",
    region: "the Gympie region and Mary Valley",
    distance: "about an hour south of our Maryborough base",
    title: "Security Systems Gympie | CCTV & Camera Installation",
    metaDescription:
      "CCTV, alarm, 4G solar camera and security system installation for Gympie homes, farms and acreage, from the CBD to the Mary Valley. Call 0416 945 872.",
    h1: "CCTV & Security Camera Installation in Gympie",
    image: "/assets/images/home-safety-connected.webp",
    lead:
      "Gympie is regular territory for Bannister Communications — about an hour south of our Maryborough base. We install CCTV, alarm systems, 4G solar cameras, point-to-point wireless links, and data and antenna cabling for Gympie homes, businesses, farms and acreage properties, from the CBD and Southside out to the Mary Valley and the Cooloola coast.",
    suburbs: [
      "Gympie CBD", "Southside", "Jones Hill", "Monkland", "Victory Heights", "The Palms",
      "Pie Creek", "Widgee", "Kandanga", "Imbil", "Tin Can Bay", "Rainbow Beach",
      "Cooloola Cove", "Goomeri", "Kilkivan",
    ],
    suburbNote:
      "This is the area we aim to cover around Gympie. Some of the outer Mary Valley and North Burnett towns depend on the week's schedule — call and we will tell you straight away whether we can get to your address.",
    considerationsHeading: "What to Think About for a Gympie Installation",
    considerations: [
      ["Acreage and distance from town",
        "A lot of Gympie properties are on acreage where the front gate is a few hundred metres from the house and the nearest neighbour is further still. That changes the job — the priority is usually the driveway entrance, the shed and the house approach, and the challenge is getting power and a signal to a camera that far out. We use 4G solar cameras, point-to-point wireless links and long-range planning so you can see the gate from the kitchen."],
      ["Flood-prone low areas",
        "Parts of Gympie — the CBD, around Kidd Bridge, the low spots along the Mary River — flood, and they flood fast. We mount recorders and power supplies well above known flood heights, keep cabling out of the areas that go under first, and can set a system up so footage is held off-site rather than only on a box that might not survive."],
      ["Farm sheds, fuel and equipment theft",
        "Rural theft — diesel, tools, quad bikes, stock — is why a lot of Gympie farmers call us. Those jobs are about the shed, the fuel tank and the tracks onto the property, usually with no mains power nearby. Active-deterrence cameras that trigger a light and a spoken warning, combined with solar power and a wireless link back to the house, do more than a camera that only records."],
      ["4G cameras where there is no internet",
        "Beyond the Gympie town edge, fixed internet gets patchy or disappears, and plenty of sheds, dams and back gates have no connection at all. A 4G solar camera has its own SIM and solar panel, so it sends alerts and live view to your phone from almost anywhere with mobile coverage. We test the signal at the mounting point before we install."],
    ],
    servicesHeading: "Security & Communications Services in Gympie",
    wiredWirelessQ: "Wired, wireless or solar cameras for a rural Gympie property?",
    wiredWirelessA:
      "On acreage it is usually a mix. We run wired cameras around the house and shed where there is power and a workable cable path, and use 4G solar cameras or a point-to-point wireless link for the front gate, a back paddock or a second shed with no mains power. The right combination depends on distance, tree cover and where you actually need to see.",
    projectKeyword: null,
    faqExtra: [],
  },
];

/* ============================================================= helpers */

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyStatic(src, dest) {
  const name = path.basename(src);
  if (copyExcludes.has(name)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    ensureDir(dest);
    for (const entry of fs.readdirSync(src)) {
      copyStatic(path.join(src, entry), path.join(dest, entry));
    }
    return;
  }
  if (fileExcludes.has(name)) return;
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

function stripHtml(value = "") {
  return String(value)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function isoDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? new Date().toISOString().slice(0, 10)
    : date.toISOString().slice(0, 10);
}

function readableDate(value) {
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(isoDate(value)));
}

/** Most recent git commit date (YYYY-MM-DD) across the given files, else newest mtime. */
function lastmodFor(relPaths) {
  let best = "";
  for (const rel of relPaths) {
    const abs = path.join(root, rel);
    if (!fs.existsSync(abs)) continue;
    let stamp = "";
    try {
      stamp = execFileSync("git", ["log", "-1", "--format=%cs", "--", rel], {
        cwd: root,
        encoding: "utf8",
      }).trim();
    } catch {
      stamp = "";
    }
    if (!stamp) stamp = new Date(fs.statSync(abs).mtime).toISOString().slice(0, 10);
    if (stamp > best) best = stamp;
  }
  return best || new Date().toISOString().slice(0, 10);
}

function jsonLd(objects) {
  return objects
    .filter(Boolean)
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n  ");
}

function layout({ title, description, canonical, image, type = "website", current = "", body, schema = "" }) {
  // Titles are authored to length. Only append the brand to short standalone
  // titles (e.g. blog post headlines) that have room for it.
  const pageTitle =
    title.includes("|") || title.includes(site.name) || title.length >= 44
      ? title
      : `${title} | ${site.name}`;
  const resolvedImage = image?.startsWith("http") ? image : `${site.url}${image || site.defaultImage}`;
  return `<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(description || site.description)}">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/webp" href="/assets/images/bannister-logo.webp">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeHtml(description || site.description)}">
  <meta property="og:image" content="${escapeHtml(resolvedImage)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:type" content="${type}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
  <meta name="twitter:description" content="${escapeHtml(description || site.description)}">
  <meta name="twitter:image" content="${escapeHtml(resolvedImage)}">
  <link rel="alternate" type="application/atom+xml" title="${site.name} Blog Feed" href="${site.url}/blog/feed.xml">
  <link rel="stylesheet" href="${site.css}">
  ${localBusinessLd()}
  ${schema}
  ${analyticsHead()}
</head>
<body>
  ${navHtml(current)}
  <main>${body}</main>
  ${footerHtml()}
  <script src="${site.js}" defer></script>
</body>
</html>
`;
}

/* ===================================================== service page */

function serviceSchema(page) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/${page.slug}#service`,
    name: page.name,
    url: `${site.url}/${page.slug}`,
    description: page.description,
    serviceType: page.name,
    areaServed: [
      { "@type": "City", name: "Maryborough, Queensland" },
      { "@type": "City", name: "Hervey Bay, Queensland" },
      { "@type": "City", name: "Gympie, Queensland" },
      { "@type": "AdministrativeArea", name: "Fraser Coast, Queensland" },
    ],
    provider: { "@id": `${site.url}/#business` },
  };
}

function townLinksBlock(heading) {
  const cards = towns
    .map(
      (t) => `
        <a class="related-service-card" href="/${t.slug}">
          <span>${escapeHtml(t.name)}</span>
          <small>View ${escapeHtml(t.name)} services</small>
        </a>`,
    )
    .join("");
  return `
      <section class="detail-scope">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Service areas</p>
            <h2>${escapeHtml(heading)}</h2>
            <p>Bannister Communications is based in Maryborough and installs this service across the Fraser Coast and Gympie. Pick your area for local detail, suburbs and FAQs.</p>
          </div>
          <div class="related-service-grid">${cards}</div>
        </div>
      </section>`;
}

function relatedServiceLinks(currentSlug) {
  return servicePages
    .filter((page) => page.slug !== currentSlug)
    .map(
      (page) => `
        <a class="related-service-card" href="/${page.slug}">
          <span>${escapeHtml(page.name)}</span>
          <small>Explore service</small>
        </a>`,
    )
    .join("");
}

function quoteHref(service) {
  return service ? `/contact.html?service=${encodeURIComponent(service)}` : "/contact.html";
}

/** Two-column hero used by service and town pages: copy + CTAs left, image right. */
function splitHero({ eyebrow, heading, subtitle, image, imageAlt, quoteLabel, quoteService, trackLabel }) {
  return `
      <section class="page-hero hero-split">
        <div class="container hero-split__grid">
          <div class="hero-split__copy">
            <p class="eyebrow">${escapeHtml(eyebrow)}</p>
            <h1>${escapeHtml(heading)}</h1>
            <p class="hero-subtitle">${escapeHtml(subtitle)}</p>
            <div class="cta-buttons">
              <a href="${quoteHref(quoteService)}" class="btn btn-primary" data-track="quote_click" data-track-label="${escapeHtml(trackLabel)}_hero">${escapeHtml(quoteLabel)}</a>
              <a href="${site.phoneHref}" class="btn btn-secondary" data-track="call_click" data-track-label="${escapeHtml(trackLabel)}_hero">Call ${site.phone}</a>
            </div>
            <ul class="hero-points">
              <li>Free, itemised quotes</li>
              <li>Licensed and insured, #${site.licence}</li>
              <li>Local to the Fraser Coast for 25+ years</li>
            </ul>
          </div>
          <figure class="hero-split__media">
            <img src="${image}" alt="${escapeHtml(imageAlt)}" width="640" height="440" loading="eager" fetchpriority="high">
          </figure>
        </div>
      </section>`;
}

function ctaSection({ heading, copy, quoteService, trackLabel }) {
  return `
      <section class="cta-section">
        <div class="container cta-section__inner">
          <div>
            <h2>${escapeHtml(heading)}</h2>
            <p>${escapeHtml(copy)}</p>
          </div>
          <div class="cta-buttons">
            <a href="${quoteHref(quoteService)}" class="btn btn-primary" data-track="quote_click" data-track-label="${escapeHtml(trackLabel)}_footer_cta">Request a Free Quote</a>
            <a href="${site.phoneHref}" class="btn btn-secondary" data-track="call_click" data-track-label="${escapeHtml(trackLabel)}_footer_cta">Call ${site.phone}</a>
          </div>
        </div>
      </section>`;
}

function featureSection(feature) {
  if (!feature) return "";
  const specs = feature.specs
    .map(([label, value]) => `<div class="spec-row"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`)
    .join("");
  return `
      <section class="product-spotlight">
        <div class="container product-spotlight__grid">
          <figure class="product-spotlight__media">
            <img src="${feature.image}" alt="${escapeHtml(feature.imageAlt)}" width="540" height="392" loading="lazy" decoding="async">
          </figure>
          <div>
            <p class="eyebrow">${escapeHtml(feature.eyebrow)}</p>
            <h2>${escapeHtml(feature.title)}</h2>
            <p class="product-spotlight__code">Model ${escapeHtml(feature.code)}</p>
            <p>${escapeHtml(feature.intro)}</p>
            <dl class="spec-list">${specs}</dl>
            ${feature.note ? `<p class="product-spotlight__note">${escapeHtml(feature.note)}</p>` : ""}
          </div>
        </div>
      </section>`;
}

function renderServicePage(page) {
  const benefitCards = page.benefits
    .map(
      ([title, copy]) => `
        <article class="detail-card">
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(copy)}</p>
        </article>`,
    )
    .join("");
  const included = page.included.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const questions = page.questions
    .map(
      ([question, answer]) => `
        <details class="faq-item">
          <summary><h3>${escapeHtml(question)}</h3></summary>
          <p>${escapeHtml(answer)}</p>
        </details>`,
    )
    .join("");
  const track = page.slug.replace(/\.html$/, "");

  const hikvisionSection = page.hikvision
    ? `
      <section class="detail-scope">
        <div class="container detail-scope__grid">
          <div>
            <p class="eyebrow">Genuine equipment</p>
            <h2>An Authorised Hikvision Silver Partner in the Wide Bay</h2>
            <p>Bannister Communications is an Authorised Hikvision Australia Silver Value Added Solution Partner. For you that means the cameras and recorders we supply are genuine Australian stock with a valid manufacturer warranty, current firmware and security updates, and support that does not evaporate because the gear came through a grey-import channel. We also install HiLook and PSA Centrii where they are the better fit for the site and budget.</p>
          </div>
          <aside class="local-proof-card">
            <p class="local-proof-card__label">What partner status covers</p>
            <h2>Genuine Stock &amp; Real Warranty</h2>
            <ul>
              <li>Authorised Australian Hikvision supply</li>
              <li>Valid manufacturer warranty and firmware support</li>
              <li>Correct system design, not a box off a shelf</li>
              <li>Local support after the install</li>
            </ul>
          </aside>
        </div>
      </section>`
    : "";

  const projects = projectsForService(loadProjects(), page.keywords);
  const projectSection = renderProjectSection({
    projects,
    heading: `Recent ${page.name.toLowerCase()} work`,
    intro: "",
  });

  const schema = jsonLd([
    serviceSchema(page),
    {
      "@context": "https://schema.org",
      ...breadcrumbLd([
        ["Home", "/"],
        ["Services", "/services.html"],
        [page.name, `/${page.slug}`],
      ]),
    },
    faqLd(page.questions),
  ]);

  return layout({
    title: page.title,
    description: page.description,
    canonical: `${site.url}/${page.slug}`,
    image: page.image,
    current: page.slug,
    schema,
    body: `
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <div class="container"><a href="/">Home</a> / <a href="/services.html">Services</a> / <span>${escapeHtml(page.name)}</span></div>
      </nav>
      ${splitHero({
        eyebrow: page.eyebrow,
        heading: page.heading,
        subtitle: "Based in Maryborough and serving Hervey Bay, Gympie and the wider Fraser Coast.",
        image: page.image,
        imageAlt: page.imageAlt,
        quoteLabel: "Request a Free Quote",
        quoteService: page.quoteService,
        trackLabel: track,
      })}
      ${trustStripHtml()}
      <section class="detail-intro">
        <div class="container detail-intro__single">
          <p class="detail-lead">${escapeHtml(page.intro)}</p>
          <p>With more than 25 years of telecommunications and security experience, Bannister Communications focuses on suitable equipment, tidy workmanship and a handover you can understand.</p>
        </div>
      </section>
      <section class="detail-benefits">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Practical outcomes</p>
            <h2>${escapeHtml(page.h2Benefits)}</h2>
          </div>
          <div class="detail-card-grid">${benefitCards}</div>
        </div>
      </section>
      ${featureSection(page.feature)}
      <section class="detail-scope">
        <div class="container detail-scope__grid">
          <div>
            <p class="eyebrow">What we can help with</p>
            <h2>${escapeHtml(page.h2Scope)}</h2>
            <ul class="detail-checklist">${included}</ul>
          </div>
          <aside class="local-proof-card">
            <p class="local-proof-card__label">Local confidence</p>
            <h2>${escapeHtml(page.short)} From a Local, Licensed Installer</h2>
            <p>Bannister Communications is based in Maryborough and regularly works across Hervey Bay, Gympie and the surrounding Wide Bay.</p>
            <ul>
              <li>Security Licence #${site.licence}</li>
              <li>Hikvision Australia Silver Partner 2026</li>
              <li>Residential, commercial and rural work</li>
            </ul>
            <a class="btn btn-primary" href="${quoteHref(page.quoteService)}" data-track="quote_click" data-track-label="${track}_proof_card">Get a free quote</a>
          </aside>
        </div>
      </section>
      ${page.extra || ""}
      ${hikvisionSection}
      ${projectSection}
      ${townLinksBlock(page.h2Local)}
      <section class="faq-section detail-faq">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Common questions</p>
            <h2>${escapeHtml(page.name)}: Common Questions</h2>
          </div>
          <div class="faq-grid">${questions}</div>
        </div>
      </section>
      <section class="related-services">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Related services</p>
            <h2>${escapeHtml(page.h2Related)}</h2>
          </div>
          <div class="related-service-grid">${relatedServiceLinks(page.slug)}</div>
        </div>
      </section>
      ${ctaSection({
        heading: page.h2Cta,
        copy: "Tell us about the property, location and result you need. We'll help you work out the practical next step.",
        quoteService: page.quoteService,
        trackLabel: track,
      })}`,
  });
}

/* ======================================================== town page */

const TOWN_SERVICE_BLOCKS = [
  {
    slug: "cctv-installation.html",
    h3: "CCTV & security cameras",
    copy: (t) =>
      `HiLook, Hikvision and PSA Centrii cameras with NVR recording, smart human and vehicle detection and phone viewing, planned around the entry points and blind spots on your ${t} property. We assess lighting and camera angles on site rather than selling a fixed camera count.`,
    anchor: "CCTV installation",
  },
  {
    slug: "4g-solar-cameras.html",
    h3: "4G & solar cameras",
    copy: () =>
      `Solar-powered 4G cameras with their own SIM for gates, sheds, building sites and anywhere without wifi or mains power. Pan and tilt, colour night vision, siren and two-way talk, with alerts straight to your phone.`,
    anchor: "4G solar cameras",
  },
  {
    slug: "alarm-systems.html",
    h3: "Alarm systems",
    copy: () =>
      `PSA Centrii wireless alarms with door, window and motion sensors, sirens and smartphone arming, matched to how you actually use the building. Wireless sensors suit older homes where new cabling would mean cutting into walls.`,
    anchor: "alarm systems",
  },
  {
    slug: "cctv-maintenance.html",
    h3: "CCTV maintenance & repairs",
    copy: () =>
      `Health checks, cleaning, re-aiming, firmware updates and fault finding for existing systems, including ones we did not install. Scheduled service visits available for businesses.`,
    anchor: "CCTV maintenance",
  },
  {
    slug: "point-to-point-wireless.html",
    h3: "Point-to-point wireless",
    copy: () =>
      `Hikvision wireless bridges that carry your network and camera footage between the house, sheds, gates and second dwellings where trenching cable is not practical. We check line of sight and power at both ends before quoting.`,
    anchor: "point-to-point wireless links",
  },
  {
    slug: "wifi-installation.html",
    h3: "WiFi installation",
    copy: () =>
      `Ruijie Reyee WiFi access points for homes, businesses, sheds and workshops, positioned to remove dead zones and give strong, stable coverage across the whole property.`,
    anchor: "WiFi installation",
  },
  {
    slug: "data-cabling-antennas.html",
    h3: "TV antennas & data cabling",
    copy: () =>
      `TV antenna installation, alignment and fault finding, extra TV points, Cat 6 data points and cabling for cameras and access points, all tidily run and tested before handover.`,
    anchor: "TV antennas and data cabling",
  },
];

const TOWN_PROCESS = [
  ["Free on-site assessment", "We walk the property with you, look at entry points, lighting, cable paths, power and internet, and talk through what you actually want the system to do."],
  ["An itemised written quote", "You get a quote that lists each part and what it costs, so you can add or drop things and see the effect. No pressure, no obligation."],
  ["Tidy installation", "Cameras, sensors and cabling are mounted and routed to last, with as little disruption to the building as possible. Most homes are a one-day job."],
  ["Testing and handover", "We test night vision, recording, playback, alerts and remote access, set the app up on your own phone, and leave written notes."],
  ["Local support afterwards", "If something needs adjusting, expanding or servicing later, you are calling a local installer, not a call centre."],
];

// TODO (Craig): once we have a typical 4-camera home CCTV price range, add it to
// the first answer below. See content/INTAKE.md and CHANGED_URLS.md section 3.
function townFaq(town) {
  const other = towns.filter((t) => t.slug !== town.slug).map((t) => t.name);
  return [
    [
      `How much does CCTV installation cost in ${town.name}?`,
      `It depends on how many cameras you need, whether existing cabling can be reused, and how far the recorder sits from the cameras. A straightforward four-camera system for a single-storey home sits at the lower end; add a second storey, a detached shed, coastal-grade housings, or solar and wireless for an outbuilding, and it climbs. We do not publish a fixed price because every property is different — but every quote is free and itemised, so you can see exactly what each part costs before you decide. Call ${site.phone}.`,
    ],
    [
      `Can I watch my ${town.name} cameras from my phone?`,
      `Yes. We set the app up on your own phone or tablet, not just ours, and show you live view, playback and motion alerts before we leave. It works over home wifi and mobile data, so you can check the property from anywhere.`,
    ],
    [town.wiredWirelessQ, town.wiredWirelessA],
    [
      `Can my neighbour point a camera at my house?`,
      `A home CCTV camera that incidentally captures part of a neighbouring property or the footpath is generally allowed, but deliberately targeting the inside of someone's home or yard, or recording audio of private conversations, can cross a line. We aim cameras at your own property and mask areas we do not need to see. For a dispute or a specific legal question, the Queensland Office of the Information Commissioner (oic.qld.gov.au) is the place to start — we install to good practice, but we do not give legal advice.`,
    ],
    [
      `Do you upgrade existing systems or only new installs?`,
      `Both. We regularly inspect an existing recorder, cameras, cabling and network, keep the parts that are still sound — often the cabling — and replace or add only what needs it. If a system just needs a service, a re-aim or a firmware update, we will tell you that.`,
    ],
    [
      `Alarm or CCTV — which do I need?`,
      `They do different jobs. An alarm is about getting people out and getting a response when someone is somewhere they should not be. CCTV is about seeing what happened and identifying who. Most security-conscious ${town.name} homes end up with both, layered together — see our <a href="/alarm-systems.html">alarm systems</a> and <a href="/cctv-installation.html">CCTV installation</a> pages — and we can phase it if budget is tight.`,
    ],
    [
      `Can you put a camera somewhere with no power or internet?`,
      `Yes. A <a href="/4g-solar-cameras.html">4G solar camera</a> has its own solar panel and SIM, so it works at a gate, shed or building site with no power or wifi. Where you would rather keep everything on one recorder, a <a href="/point-to-point-wireless.html">point-to-point wireless link</a> can carry footage back to the house.`,
    ],
    ...town.faqExtra,
  ];
}

function townSchema(town, faq) {
  return jsonLd([
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${site.url}/${town.slug}#service`,
      name: `Security and Communications Installation in ${town.name}`,
      url: `${site.url}/${town.slug}`,
      description: town.metaDescription,
      serviceType: "CCTV, security camera, alarm and 4G camera installation",
      areaServed: { "@type": "City", name: `${town.name}, Queensland` },
      provider: { "@id": `${site.url}/#business` },
    },
    {
      "@context": "https://schema.org",
      ...breadcrumbLd([
        ["Home", "/"],
        [`${town.name} services`, `/${town.slug}`],
      ]),
    },
    faqLd(faq.map(([q, a]) => [q, stripHtml(a)])),
  ]);
}

function renderTownPage(town) {
  const projects = projectsForTown(loadProjects(), town.name);
  const reviews = loadReviews();
  const faq = townFaq(town);
  const otherTowns = towns.filter((t) => t.slug !== town.slug);

  const suburbList = town.suburbs.map((s) => `<li>${escapeHtml(s)}</li>`).join("\n            ");

  const serviceBlocks = TOWN_SERVICE_BLOCKS.map(
    (b) => `
        <article class="detail-card">
          <h3>${escapeHtml(b.h3)}</h3>
          <p>${escapeHtml(b.copy(town.name))}</p>
          <a href="/${b.slug}">${escapeHtml(b.anchor)} in ${escapeHtml(town.name)}</a>
        </article>`,
  ).join("");

  const considerations = town.considerations
    .map(
      ([h3, p]) => `
          <article class="detail-card">
            <h3>${escapeHtml(h3)}</h3>
            <p>${escapeHtml(p)}</p>
          </article>`,
    )
    .join("");

  const faqItems = faq
    .map(
      ([q, a]) => `
        <details class="faq-item">
          <summary><h3>${escapeHtml(q)}</h3></summary>
          <p>${a}</p>
        </details>`,
    )
    .join("");

  const distanceClause = town.distance ? ` (${town.distance})` : "";

  return layout({
    title: town.title,
    description: town.metaDescription,
    canonical: `${site.url}/${town.slug}`,
    image: town.image,
    current: town.slug,
    schema: townSchema(town, faq),
    body: `
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <div class="container"><a href="/">Home</a> / <span>${escapeHtml(town.name)} services</span></div>
      </nav>
      ${splitHero({
        eyebrow: `${town.name} security & communications`,
        heading: town.h1,
        subtitle: `Security cameras, CCTV, alarms and 4G cameras for ${town.name} homes and businesses${distanceClause}.`,
        image: town.image,
        imageAlt: `Home security equipment installed by Bannister Communications for ${town.name} properties`,
        quoteLabel: `Request a ${town.name} Quote`,
        quoteService: "",
        trackLabel: town.slug.replace(/\.html$/, ""),
      })}
      ${trustStripHtml()}
      <section class="detail-intro">
        <div class="container detail-intro__single">
          <p class="detail-lead">${escapeHtml(town.lead)}</p>
        </div>
      </section>
      <section class="detail-benefits">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">${escapeHtml(town.name)} coverage</p>
            <h2>Suburbs We Cover Around ${escapeHtml(town.name)}</h2>
          </div>
          <ul class="location-list">
            ${suburbList}
          </ul>
          <p class="location-note">${escapeHtml(town.suburbNote)}</p>
        </div>
      </section>
      <section class="detail-scope">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Services</p>
            <h2>${escapeHtml(town.servicesHeading)}</h2>
          </div>
          <div class="detail-card-grid detail-card-grid--services">${serviceBlocks}</div>
        </div>
      </section>
      <section class="detail-benefits">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Local knowledge</p>
            <h2>${escapeHtml(town.considerationsHeading)}</h2>
          </div>
          <div class="detail-card-grid">${considerations}</div>
        </div>
      </section>
      <section class="detail-scope">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">What to expect</p>
            <h2>How a ${escapeHtml(town.name)} Installation Runs</h2>
          </div>
          <ul class="detail-checklist detail-checklist--wide">
            ${TOWN_PROCESS.map(
              ([h, p]) => `<li><strong>${escapeHtml(h)}.</strong> ${escapeHtml(p)}</li>`,
            ).join("\n            ")}
          </ul>
        </div>
      </section>
      ${renderProjectSection({
        projects,
        heading: `Recent work in ${town.name}`,
        intro: "",
      })}
      ${renderReviewSection({ reviews, heading: "What customers say" })}
      ${town.community || ""}
      <section class="faq-section detail-faq">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">${escapeHtml(town.name)} questions</p>
            <h2>${escapeHtml(town.name)} Security: Common Questions</h2>
          </div>
          <div class="faq-grid">${faqItems}</div>
        </div>
      </section>
      <section class="related-services">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Nearby</p>
            <h2>Other Areas We Cover</h2>
          </div>
          <div class="related-service-grid">
            ${otherTowns
              .map(
                (t) => `
            <a class="related-service-card" href="/${t.slug}">
              <span>${escapeHtml(t.name)}</span>
              <small>View ${escapeHtml(t.name)} services</small>
            </a>`,
              )
              .join("")}
          </div>
        </div>
      </section>
      ${ctaSection({
        heading: `Request a ${town.name} Quote`,
        copy: "Tell us what you want to protect or connect and we'll recommend a practical next step. Free, itemised quotes.",
        quoteService: "",
        trackLabel: town.slug.replace(/\.html$/, ""),
      })}`,
  });
}

/* ============================================================== write */

/** Noindex page that forwards to `target`. A fallback for when the CloudFront
 * 301 (infra/cloudfront-redirects.js) is not in place, so old links never 404. */
function redirectStub(target) {
  const abs = `${site.url}${target}`;
  return `<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex, follow">
  <title>Page moved | ${site.name}</title>
  <link rel="canonical" href="${abs}">
  <meta http-equiv="refresh" content="0; url=${target}">
</head>
<body>
  <p>This page has moved to <a href="${target}">${abs}</a>.</p>
</body>
</html>
`;
}

function writeSeoPages() {
  for (const town of townPages) {
    fs.writeFileSync(path.join(outDir, town.slug), renderTownPage(town));
  }
  for (const page of servicePages) {
    fs.writeFileSync(path.join(outDir, page.slug), renderServicePage(page));
  }
  for (const [from, to] of Object.entries(movedPages)) {
    fs.writeFileSync(path.join(outDir, from), redirectStub(to));
  }
}

function injectStaticPartials() {
  for (const filename of Object.keys(STATIC_CURRENT)) {
    const file = path.join(outDir, filename);
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf8");
    fs.writeFileSync(file, injectIntoStatic(html, filename));
  }
}

/* =============================================================== blog */

/**
 * Two CMS posts were published with mangled slugs ("untitl...", "untitled-pos").
 * The build serves them at clean URLs and leaves a redirect stub at the old one.
 * If the slug is later fixed in the CMS this map simply stops matching.
 */
const BLOG_SLUG_FIXES = {
  "untitlcctv-camera-placement-where-should-security-cameras-be-installeded-post": "where-to-place-security-cameras",
  "untitled-pos": "cctv-installation-cost",
};

function cleanTitle(value = "") {
  // "UntitlCCTV Camera Placement..." -> "CCTV Camera Placement..."
  return String(value).replace(/^untitl(?:ed)?(?:[\s-]*post)?\s*/i, "").trim();
}

const LEGACY_IMAGE_MAP = {
  "/assets/images/Home_Safety_connected.jpg": "/assets/images/home-safety-connected.webp",
  "/assets/images/active_deterrence_system.jpg": "/assets/images/active-deterrence-system.webp",
  "/assets/images/gate_keeper.jpg": "/assets/images/gate-keeper-intercom.webp",
  "/assets/images/new_logo.PNG": "/assets/images/bannister-logo.webp",
  "/assets/images/Craig.png": "/assets/images/craig-bannister.webp",
};

function normalizeLegacyImages(post) {
  const next = { ...post };
  if (next.featuredImage && LEGACY_IMAGE_MAP[next.featuredImage]) {
    next.featuredImage = LEGACY_IMAGE_MAP[next.featuredImage];
  }
  if (next.body) {
    let body = next.body;
    for (const [legacyPath, modernPath] of Object.entries(LEGACY_IMAGE_MAP)) {
      body = body.split(legacyPath).join(modernPath);
    }
    next.body = body;
  }
  return next;
}

function readPosts() {
  if (!fs.existsSync(dataPath)) return [];
  return JSON.parse(fs.readFileSync(dataPath, "utf8"))
    .filter((post) => post.status === "published")
    .map((post) => {
      const fixed = BLOG_SLUG_FIXES[post.slug];
      const next = normalizeLegacyImages({ ...post, title: cleanTitle(post.title) || post.title });
      if (post.seoTitle) next.seoTitle = cleanTitle(post.seoTitle) || next.title;
      if (fixed) {
        next.oldSlug = post.slug;
        next.slug = fixed;
      }
      return next;
    })
    .sort((left, right) => new Date(right.date) - new Date(left.date));
}

/** Point each post's closing call to action at the most relevant service page. */
function blogServiceLink(post) {
  const text = `${post.slug} ${post.title} ${post.seoTitle || ""}`.toLowerCase();
  if (/maint|checklist|storm|service/.test(text)) return ["/cctv-maintenance.html", "Book a CCTV service", "Maintenance/Upgrades"];
  if (/solguard|sol guard|solar|4g/.test(text)) return ["/4g-solar-cameras.html", "See 4G & solar cameras", "4G / Solar Camera"];
  if (/alarm/.test(text)) return ["/alarm-systems.html", "See alarm systems", "Alarm Systems"];
  if (/wifi|wi-fi|access point/.test(text)) return ["/wifi-installation.html", "See WiFi installation", "WiFi Installation"];
  if (/cabling|antenna|communication/.test(text)) return ["/data-cabling-antennas.html", "See cabling & antennas", "TV and Antenna Installation"];
  return ["/cctv-installation.html", "See CCTV installation", "CCTV Installation"];
}

function renderBlogIndex(posts) {
  const cards = posts.length
    ? posts
        .map(
          (post) => `
          <article class="blog-card">
            ${post.featuredImage ? `<a href="/blog/${post.slug}/" class="blog-card__image-link"><img src="${post.featuredImage}" alt="${escapeHtml(post.title)}" class="blog-card__image" loading="lazy"></a>` : ""}
            <div class="blog-card__content">
              <p class="blog-meta"><time datetime="${isoDate(post.date)}">${readableDate(post.date)}</time></p>
              <h2><a href="/blog/${post.slug}/">${escapeHtml(post.title)}</a></h2>
              <p>${escapeHtml(post.description || "")}</p>
              <a class="learn-more" href="/blog/${post.slug}/">Read article</a>
            </div>
          </article>`,
        )
        .join("\n")
    : `<div class="blog-empty"><p>No posts yet. Check back soon for security and CCTV advice.</p></div>`;

  return layout({
    title: "Security Tips and CCTV Advice",
    description: "Security camera, CCTV maintenance, alarm system, and communications advice from Bannister Communications in Maryborough.",
    canonical: `${site.url}/blog/`,
    current: "blog",
    body: `
      <section class="page-hero blog-hero">
        <div class="container">
          <h1>Security Tips and CCTV Advice</h1>
          <p class="hero-subtitle">Practical articles for Maryborough homes and businesses planning CCTV, alarms, and communications upgrades.</p>
        </div>
      </section>
      <section class="blog-section">
        <div class="container">
          <div class="blog-grid">${cards}</div>
        </div>
      </section>`,
  });
}

function renderPost(post) {
  const canonical = `${site.url}/blog/${post.slug}/`;
  const serviceLink = blogServiceLink(post);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.description,
    datePublished: isoDate(post.date),
    dateModified: post.updatedAt || isoDate(post.date),
    author: { "@type": "Organization", name: site.name },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: `${site.url}/assets/images/bannister-logo.webp` },
    },
    image: post.featuredImage ? `${site.url}${post.featuredImage}` : `${site.url}${site.defaultImage}`,
    mainEntityOfPage: canonical,
    articleBody: stripHtml(post.body).slice(0, 5000),
  };

  return layout({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.description,
    canonical,
    image: post.featuredImage,
    type: "article",
    current: "blog",
    schema: `<script type="application/ld+json">${JSON.stringify(articleSchema)}</script>`,
    body: `
      <section class="page-hero blog-hero">
        <div class="container">
          <p class="blog-meta"><time datetime="${isoDate(post.date)}">${readableDate(post.date)}</time></p>
          <h1>${escapeHtml(post.title)}</h1>
          ${post.description ? `<p class="hero-subtitle">${escapeHtml(post.description)}</p>` : ""}
        </div>
      </section>
      <article class="blog-post">
        <div class="container blog-post__container">
          ${post.featuredImage ? `<img src="${post.featuredImage}" alt="${escapeHtml(post.title)}" class="blog-post__image" loading="eager">` : ""}
          <div class="blog-content">${post.body || ""}</div>
          <div class="blog-cta">
            <h2>Want a local installer to take care of it?</h2>
            <p>Bannister Communications installs and services security systems across Maryborough, Hervey Bay and Gympie. Free, itemised quotes.</p>
            <div class="cta-buttons">
              <a href="${quoteHref(serviceLink[2])}" class="btn btn-primary" data-track="quote_click" data-track-label="blog_cta">Request a Free Quote</a>
              <a href="${site.phoneHref}" class="btn btn-secondary" data-track="call_click" data-track-label="blog_cta">Call ${site.phone}</a>
            </div>
            <p class="blog-cta__link"><a href="${serviceLink[0]}">${escapeHtml(serviceLink[1])}</a></p>
          </div>
        </div>
      </article>`,
  });
}

function writeBlog(posts) {
  ensureDir(path.join(outDir, "blog"));
  const indexHtml = renderBlogIndex(posts);
  fs.writeFileSync(path.join(outDir, "blog", "index.html"), indexHtml);

  for (const post of posts) {
    const html = renderPost(post);
    const postDir = path.join(outDir, "blog", post.slug);
    ensureDir(postDir);
    fs.writeFileSync(path.join(postDir, "index.html"), html);
    if (post.oldSlug) {
      const stub = redirectStub(`/blog/${post.slug}/`);
      ensureDir(path.join(outDir, "blog", post.oldSlug));
      fs.writeFileSync(path.join(outDir, "blog", post.oldSlug, "index.html"), stub);
    }
  }
}

/* ============================================================ sitemap */

function writeSitemap(posts) {
  const generatorInputs = ["scripts/build-site.js", "scripts/partials.js", "content/projects.yml", "content/reviews.yml"];
  const generatedLastmod = lastmodFor(generatorInputs);

  const basePages = [
    { url: "/", priority: "1.0", src: ["index.html"] },
    { url: "/services.html", priority: "0.9", src: ["services.html"] },
    { url: "/contact.html", priority: "0.9", src: ["contact.html"] },
    { url: "/about.html", priority: "0.7", src: ["about.html"] },
    { url: "/maryborough.html", priority: "0.9", src: generatorInputs },
    { url: "/hervey-bay.html", priority: "0.9", src: generatorInputs },
    { url: "/gympie.html", priority: "0.9", src: generatorInputs },
    { url: "/cctv-installation.html", priority: "0.9", src: generatorInputs },
    { url: "/alarm-systems.html", priority: "0.8", src: generatorInputs },
    { url: "/4g-solar-cameras.html", priority: "0.9", src: generatorInputs },
    { url: "/cctv-maintenance.html", priority: "0.8", src: generatorInputs },
    { url: "/point-to-point-wireless.html", priority: "0.8", src: generatorInputs },
    { url: "/wifi-installation.html", priority: "0.8", src: generatorInputs },
    { url: "/data-cabling-antennas.html", priority: "0.8", src: generatorInputs },
    { url: "/blog/", priority: "0.7", src: ["scripts/build-site.js", "data/cmsBlogPosts.json"] },
  ];

  const urls = [
    ...basePages.map((page) => ({
      loc: `${site.url}${page.url}`,
      lastmod: page.src === generatorInputs ? generatedLastmod : lastmodFor(page.src),
      changefreq: "monthly",
      priority: page.priority,
    })),
    ...posts.map((post) => ({
      loc: `${site.url}/blog/${post.slug}/`,
      lastmod: isoDate(post.updatedAt || post.date),
      changefreq: "monthly",
      priority: "0.6",
    })),
  ];

  fs.writeFileSync(
    path.join(outDir, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (item) => `  <url>
    <loc>${item.loc}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`,
      )
      .join("\n")}\n</urlset>\n`,
  );
}

function writeFeed(posts) {
  const updated = posts[0]?.date ? new Date(posts[0].date).toISOString() : new Date().toISOString();
  const entries = posts
    .map(
      (post) => `  <entry>
    <title>${escapeHtml(post.title)}</title>
    <link href="${site.url}/blog/${post.slug}/"/>
    <id>${site.url}/blog/${post.slug}/</id>
    <updated>${new Date(isoDate(post.date)).toISOString()}</updated>
    <summary>${escapeHtml(post.description || "")}</summary>
  </entry>`,
    )
    .join("\n");

  fs.writeFileSync(
    path.join(outDir, "blog", "feed.xml"),
    `<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom">\n  <title>${site.name} Blog</title>\n  <link href="${site.url}/blog/"/>\n  <updated>${updated}</updated>\n  <id>${site.url}/blog/</id>\n${entries}\n</feed>\n`,
  );
}

function configureAdmin() {
  const adminPath = path.join(outDir, "admin", "index.html");
  if (!fs.existsSync(adminPath)) return;
  const apiBase = process.env.ANCHOR_CMS_API_BASE || "";
  let html = fs.readFileSync(adminPath, "utf8");
  html = html
    .replace(/Anchor Blog Console/g, "Bannister Blog Console")
    .replace(/Anchor Web Co content manager/g, "Bannister Communications content manager")
    .replace(/const STORAGE_KEY = "anchor-blog-console-posts";/, 'const STORAGE_KEY = "bannister-blog-console-posts";')
    .replace(/const SESSION_KEY = "anchor-blog-console-session";/, 'const SESSION_KEY = "bannister-blog-console-session";')
    .replace(/const SITE_ID = "anchor-web-co";/, 'const SITE_ID = "bannister-communications";')
    .replace(/anchorwebco\.com\.au\/blog\//g, "bannistercommunications.com/blog/")
    .replace(/\/img\/og-image\.webp/g, "/assets/images/bannister-logo.webp")
    .replace(
      'window.ANCHOR_CMS_API_BASE = window.ANCHOR_CMS_API_BASE || "";',
      `window.ANCHOR_CMS_API_BASE = ${JSON.stringify(apiBase)};`,
    )
    .replace(/--accent: #007a7a;/g, "--accent: #C1272D;")
    .replace(/--accent-strong: #005f5f;/g, "--accent-strong: #a01f24;")
    .replace(/--accent-soft: #e1f5f3;/g, "--accent-soft: #fde8ea;");
  fs.writeFileSync(adminPath, html);
  fs.writeFileSync(
    path.join(outDir, "admin.html"),
    `<!DOCTYPE html><html lang="en-AU"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=/admin/"><title>Blog Console</title></head><body><p><a href="/admin/">Open Blog Console</a></p></body></html>\n`,
  );
}

function main() {
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(outDir);

  for (const entry of fs.readdirSync(root)) {
    copyStatic(path.join(root, entry), path.join(outDir, entry));
  }

  writeSeoPages();
  injectStaticPartials();
  const posts = readPosts();
  writeBlog(posts);
  writeSitemap(posts);
  writeFeed(posts);
  configureAdmin();
  console.log(`Built Bannister site with ${posts.length} published CMS posts.`);
}

main();
