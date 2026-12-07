export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  tagline: string;
  description: string;
  badge?: string;
  image: string;
  gallery?: string[];
  specs: { label: string; value: string }[];
  inStock: boolean;
}

export interface Category {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  itemCount: number;
}

export const CATEGORIES: Category[] = [
  {
    slug: "cameras",
    name: "Cameras",
    subtitle: "Full-Frame & Cinema Optical Bodies",
    description: "Engineered for pure tactile handling, unmatched dynamic range, and precision flagship photography and cinema capture.",
    image: "/products/canon-eos-r6-mark-iii.png",
    itemCount: 5,
  },
  {
    slug: "lenses",
    name: "Lenses & Optics",
    subtitle: "Pro f/2.8 Constant-Aperture Zoom Optics",
    description: "Crafted with hand-polished elements, zero chromatic aberration, and flagship f/2.8 constant-aperture performance.",
    image: "/products/canon-rf-24-70mm-f28-l-is-usm.jpg",
    itemCount: 5,
  },
  {
    slug: "action-gimbals",
    name: "Action & Gimbals",
    subtitle: "Stabilizers, 360° Capture & Rugged Action Cams",
    description: "Compact 3-axis gimbals, waterproof 8K action cameras, and pocketable vlogging rigs built for creators in motion.",
    image: "/products/dji-osmo-pocket-3.png",
    itemCount: 5,
  },
  {
    slug: "studio-lighting",
    name: "Studio Lighting",
    subtitle: "Continuous COB LEDs & High-Speed Strobes",
    description: "High-SSI bi-color, full-spectrum RGBWW, and battery-powered Bowens-mount strobes for studio and field sets.",
    image: "/products/godox-ad600pro-ii.jpg",
    itemCount: 5,
  },
  {
    slug: "audio-microphones",
    name: "Audio & Microphones",
    subtitle: "Wireless 32-Bit Systems & Shotgun Mics",
    description: "Broadcast-grade wireless lavalier systems and hybrid analog/USB shotgun microphones for crystal-clear dialogue.",
    image: "/products/rode-wireless-pro.png",
    itemCount: 5,
  },
];

export const PRODUCTS: Product[] = [
  // --- CAMERAS ---
  {
    id: "cam-canon-r6-iii",
    slug: "canon-eos-r6-mark-iii",
    name: "Canon EOS R6 Mark III",
    categorySlug: "cameras",
    categoryName: "Cameras",
    tagline: "32.5MP Full-Frame • 40 fps Burst & 7K RAW Open Gate",
    description:
      "Built for fast-paced hybrid creators, the Canon EOS R6 Mark III pairs a high-speed 32.5MP full-frame CMOS sensor with Dual Pixel CMOS AF II, 8.5-stop in-body stabilization, and internal 7K RAW Open Gate video.",
    badge: "New Release",
    image: "/products/canon-eos-r6-mark-iii.png",
    gallery: ["/products/canon-eos-r6-mark-iii.png"],
    specs: [
      { label: "Sensor", value: "32.5MP Full-Frame CMOS" },
      { label: "Processor", value: "DIGIC X" },
      { label: "Continuous Shooting", value: "Up to 40 fps Electronic" },
      { label: "Video", value: "7K RAW Open Gate / 4K 120p" },
      { label: "Stabilization", value: "Up to 8.5-Stop In-Body IS" },
      { label: "Media Slots", value: "CFexpress Type B + UHS-II SD" },
    ],
    inStock: true,
  },
  {
    id: "cam-sony-a7-v",
    slug: "sony-a7-v",
    name: "Sony A7 V",
    categorySlug: "cameras",
    categoryName: "Cameras",
    tagline: "33MP Partially-Stacked Sensor • BIONZ XR2 + AI",
    description:
      "Sony's fifth-generation full-frame all-rounder integrates a 33MP partially-stacked Exmor RS CMOS sensor and dedicated AI processing unit for 30 fps blackout-free bursts and 7K-oversampled 4K 60p video.",
    badge: "New Release",
    image: "/products/sony-a7-v.webp",
    gallery: ["/products/sony-a7-v.webp"],
    specs: [
      { label: "Sensor", value: "33.0MP Partially-Stacked Exmor RS CMOS" },
      { label: "Processor", value: "BIONZ XR2 + AI Processing Unit" },
      { label: "Continuous Shooting", value: "30 fps Blackout-Free" },
      { label: "Video", value: "7K Oversampled 4K 60p / 4K 120p" },
      { label: "Stabilization", value: "5-Axis IBIS (7.5 Stops)" },
      { label: "Weight", value: "695g" },
    ],
    inStock: true,
  },
  {
    id: "cam-nikon-z8",
    slug: "nikon-z8",
    name: "Nikon Z8",
    categorySlug: "cameras",
    categoryName: "Cameras",
    tagline: "45.7MP Stacked CMOS • 8.3K 60p N-RAW Flagship Hybrid",
    description:
      "Delivering Z9 flagship speed in a compact magnesium-alloy body, the Nikon Z8 features a 45.7MP stacked sensor, EXPEED 7 engine, 493-point deep-learning AF, and internal 8.3K N-RAW video.",
    badge: "Pro Flagship",
    image: "/products/nikon-z8.jpg",
    gallery: ["/products/nikon-z8.jpg"],
    specs: [
      { label: "Sensor", value: "45.7MP FX-Format Stacked CMOS" },
      { label: "Processor", value: "EXPEED 7" },
      { label: "Continuous Shooting", value: "20 fps RAW / 30 fps JPEG" },
      { label: "Video", value: "8.3K 60p N-RAW / 4K 120p" },
      { label: "Autofocus", value: "493-Point Deep Learning AI AF" },
      { label: "Weight", value: "910g (with battery & card)" },
    ],
    inStock: true,
  },
  {
    id: "cam-canon-r5-ii",
    slug: "canon-eos-r5-mark-ii",
    name: "Canon EOS R5 Mark II",
    categorySlug: "cameras",
    categoryName: "Cameras",
    tagline: "45MP Stacked BSI • 8K 60p RAW & Eye Control AF",
    description:
      "Engineered for commercial stills and cinema sets, the EOS R5 Mark II pairs a 45MP back-illuminated stacked sensor with DIGIC Accelerator processing, Eye-Control AF, and internal 8K 60p Light RAW.",
    badge: "Flagship",
    image: "/products/canon-eos-r5-mark-ii.png",
    gallery: ["/products/canon-eos-r5-mark-ii.png"],
    specs: [
      { label: "Sensor", value: "45.0MP Stacked BSI CMOS" },
      { label: "Processor", value: "DIGIC Accelerator + DIGIC X" },
      { label: "Continuous Shooting", value: "30 fps Electronic w/ Pre-Capture" },
      { label: "Video", value: "8K 60p RAW / 4K 120p 10-bit" },
      { label: "Viewfinder", value: "5.76M-dot OLED w/ Eye Control AF" },
      { label: "Weight", value: "746g (with battery & card)" },
    ],
    inStock: true,
  },
  {
    id: "cam-sony-fx3",
    slug: "sony-fx3",
    name: "Sony FX3",
    categorySlug: "cameras",
    categoryName: "Cameras",
    tagline: "Cinema Line Full-Frame • Dual Base ISO & Fan Cooling",
    description:
      "Sony's compact Cinema Line powerhouse combines a low-light optimized 12.1MP Exmor R sensor, active cooling fan, S-Log3 Cine EI workflow, and a detachable XLR handle for solo and studio productions.",
    badge: "Cinema Line",
    image: "/products/sony-fx3.jpg",
    gallery: ["/products/sony-fx3.jpg"],
    specs: [
      { label: "Sensor", value: "12.1MP Full-Frame Exmor R BSI CMOS" },
      { label: "Dynamic Range", value: "15+ Stops (S-Log3 / Cine EI)" },
      { label: "Video", value: "UHD 4K 120p / FHD 240p 10-bit" },
      { label: "ISO Range", value: "80 - 102,400 (Exp. 409,600)" },
      { label: "Audio", value: "Detachable Dual XLR/TRS Top Handle" },
      { label: "Weight", value: "715g (Body only)" },
    ],
    inStock: true,
  },

  // --- LENSES ---
  {
    id: "lens-canon-rf-24-70",
    slug: "canon-rf-24-70mm-f28-l-is-usm",
    name: "Canon RF 24-70mm F2.8 L IS USM",
    categorySlug: "lenses",
    categoryName: "Lenses & Optics",
    tagline: "L-Series Standard Zoom • 5-Stop Optical IS & Nano USM",
    description:
      "The workhorse standard zoom for Canon RF professionals, featuring three aspherical and three UD elements, fast Nano USM focusing, 5-stop optical image stabilization, and weather-sealed L-series construction.",
    badge: "L-Series",
    image: "/products/canon-rf-24-70mm-f28-l-is-usm.jpg",
    gallery: ["/products/canon-rf-24-70mm-f28-l-is-usm.jpg"],
    specs: [
      { label: "Mount", value: "Canon RF" },
      { label: "Focal Length", value: "24 - 70mm" },
      { label: "Aperture", value: "f/2.8 Constant (min f/22)" },
      { label: "Stabilization", value: "5-Stop Optical IS (8-Stop w/ IBIS)" },
      { label: "Filter Thread", value: "82mm" },
      { label: "Weight", value: "900g" },
    ],
    inStock: true,
  },
  {
    id: "lens-canon-rf-70-200-z",
    slug: "canon-rf-70-200mm-f28-l-is-usm-z",
    name: "Canon RF 70-200mm F2.8 L IS USM Z",
    categorySlug: "lenses",
    categoryName: "Lenses & Optics",
    tagline: "Internal-Zoom Hybrid Telephoto • Iris Ring & Power Zoom Ready",
    description:
      "Designed for both stills and cinema rigs, this internal-zoom L-series telephoto adds a smooth manual iris ring, Dual Nano USM motors, 5.5-stop IS, and support for Canon Power Zoom adapters and RF extenders.",
    badge: "Hybrid Cinema",
    image: "/products/canon-rf-70-200mm-f28-l-is-usm-z.png",
    gallery: ["/products/canon-rf-70-200mm-f28-l-is-usm-z.png"],
    specs: [
      { label: "Mount", value: "Canon RF" },
      { label: "Focal Length", value: "70 - 200mm (Internal Zoom)" },
      { label: "Aperture", value: "f/2.8 Constant (11 Blades)" },
      { label: "Stabilization", value: "5.5-Stop Optical IS" },
      { label: "Filter Thread", value: "82mm" },
      { label: "Weight", value: "1,115g" },
    ],
    inStock: true,
  },
  {
    id: "lens-sony-fe-24-70-gm2",
    slug: "sony-fe-24-70mm-f28-gm-ii",
    name: "Sony FE 24-70mm F2.8 GM II",
    categorySlug: "lenses",
    categoryName: "Lenses & Optics",
    tagline: "World's Lightest Pro 24-70mm f/2.8 • 4x XD Linear Motors",
    description:
      "Re-engineered for supreme sharpness and portability at just 695g, Sony's second-generation G Master standard zoom pairs XA and Super ED optics with four XD linear motors and a de-clickable aperture ring.",
    badge: "G Master",
    image: "/products/sony-fe-24-70mm-f28-gm-ii.jpg",
    gallery: ["/products/sony-fe-24-70mm-f28-gm-ii.jpg"],
    specs: [
      { label: "Mount", value: "Sony E (Full-Frame)" },
      { label: "Focal Length", value: "24 - 70mm" },
      { label: "Aperture", value: "f/2.8 (11 Circular Blades)" },
      { label: "Autofocus", value: "4x XD Linear Motors" },
      { label: "Filter Thread", value: "82mm" },
      { label: "Weight", value: "695g" },
    ],
    inStock: true,
  },
  {
    id: "lens-sony-fe-70-200-gm2",
    slug: "sony-fe-70-200mm-f28-gm-oss-ii",
    name: "Sony FE 70-200mm F2.8 GM OSS II",
    categorySlug: "lenses",
    categoryName: "Lenses & Optics",
    tagline: "Ultra-Light Internal Zoom Telephoto • 4x XD AF & OSS",
    description:
      "Nearly 30% lighter than its predecessor at 1,045g, the FE 70-200mm GM OSS II delivers blazing autofocus speed with four XD Linear Motors, internal zoom balance for gimbals, and 1.4x/2.0x teleconverter support.",
    badge: "G Master",
    image: "/products/sony-fe-70-200mm-f28-gm-oss-ii.jpg",
    gallery: ["/products/sony-fe-70-200mm-f28-gm-oss-ii.jpg"],
    specs: [
      { label: "Mount", value: "Sony E (Full-Frame)" },
      { label: "Focal Length", value: "70 - 200mm (Internal Zoom)" },
      { label: "Aperture", value: "f/2.8 (11 Circular Blades)" },
      { label: "Stabilization", value: "Optical SteadyShot (Modes 1/2/3)" },
      { label: "Filter Thread", value: "77mm" },
      { label: "Weight", value: "1,045g" },
    ],
    inStock: true,
  },
  {
    id: "lens-nikkor-z-24-70-s2",
    slug: "nikkor-z-24-70mm-f28-s-ii",
    name: "Nikon NIKKOR Z 24-70mm F2.8 S II",
    categorySlug: "lenses",
    categoryName: "Lenses & Optics",
    tagline: "Internal-Zoom S-Line Standard Zoom • 675g Lightweight Build",
    description:
      "Nikon's next-generation S-Line 24-70mm f/2.8 introduces an internal-zoom weather-sealed barrel, Silky Swift VCM multi-focusing system, minimal focus breathing, and a remarkably balanced 675g profile.",
    badge: "S-Line",
    image: "/products/nikkor-z-24-70mm-f28-s-ii.jpg",
    gallery: ["/products/nikkor-z-24-70mm-f28-s-ii.jpg"],
    specs: [
      { label: "Mount", value: "Nikon Z (Full-Frame)" },
      { label: "Focal Length", value: "24 - 70mm (Internal Zoom)" },
      { label: "Aperture", value: "f/2.8 (11 Rounded Blades)" },
      { label: "Autofocus", value: "Silky Swift VCM Multi-Focus" },
      { label: "Filter Thread", value: "77mm" },
      { label: "Weight", value: "675g" },
    ],
    inStock: true,
  },

  // --- ACTION & GIMBALS ---
  {
    id: "act-dji-pocket-3",
    slug: "dji-osmo-pocket-3",
    name: "DJI Osmo Pocket 3",
    categorySlug: "action-gimbals",
    categoryName: "Action & Gimbals",
    tagline: "1-Inch CMOS Sensor • 3-Axis Pocket Gimbal & 4K 120fps",
    description:
      "A palm-sized cinema vlogging rig equipped with a large 1-inch CMOS sensor, rotating 2-inch OLED touchscreen for instant horizontal or vertical shooting, ActiveTrack 6.0, and native DJI Mic connectivity.",
    badge: "Creator Favorite",
    image: "/products/dji-osmo-pocket-3.png",
    gallery: ["/products/dji-osmo-pocket-3.png"],
    specs: [
      { label: "Sensor", value: "1-Inch CMOS (20mm eq. f/2.0)" },
      { label: "Stabilization", value: "3-Axis Mechanical Gimbal" },
      { label: "Video", value: "4K 120fps / D-Log M 10-bit" },
      { label: "Display", value: "2.0-inch Rotatable OLED Touch" },
      { label: "Battery", value: "1,300mAh (~166 min runtime)" },
      { label: "Weight", value: "179g" },
    ],
    inStock: true,
  },
  {
    id: "act-dji-action-6",
    slug: "dji-osmo-action-6",
    name: "DJI Osmo Action 6",
    categorySlug: "action-gimbals",
    categoryName: "Action & Gimbals",
    tagline: "1/1.1-Inch Square Sensor • Variable f/2.0–f/4.0 & 8K Video",
    description:
      "Built for extreme action and low-light shoots, the DJI Osmo Action 6 introduces a 1/1.1-inch square CMOS sensor with variable aperture, 8K recording, 50GB built-in storage, and 20m native waterproofing.",
    badge: "New Release",
    image: "/products/dji-osmo-action-6.png",
    gallery: ["/products/dji-osmo-action-6.png"],
    specs: [
      { label: "Sensor", value: "1/1.1-inch Square CMOS (f/2.0–f/4.0)" },
      { label: "Video", value: "8K 30fps / 4K 120fps" },
      { label: "Screens", value: "Dual OLED Touchscreens (2.5\" & 1.46\")" },
      { label: "Waterproof", value: "20m Bare Body (60m w/ Case)" },
      { label: "Storage", value: "50GB Built-In" },
      { label: "Weight", value: "149g" },
    ],
    inStock: true,
  },
  {
    id: "act-dji-rs4-mini",
    slug: "dji-rs-4-mini",
    name: "DJI RS 4 Mini",
    categorySlug: "action-gimbals",
    categoryName: "Action & Gimbals",
    tagline: "Compact 2kg Mirrorless Gimbal • Automated Axis Locks",
    description:
      "A lightweight 890g stabilizer engineered for mirrorless cameras and solo creators, featuring 2nd-gen automated axis locks, 3rd-gen native vertical shooting, Teflon-enhanced balancing, and up to 13-hour battery life.",
    image: "/products/dji-rs-4-mini.png",
    gallery: ["/products/dji-rs-4-mini.png"],
    specs: [
      { label: "Payload", value: "0.4 kg – 2.0 kg (4.4 lbs)" },
      { label: "Axis Locks", value: "Automated 2nd-Gen Axis Locks" },
      { label: "Vertical Mode", value: "3rd-Gen Native Vertical Switch" },
      { label: "Battery Life", value: "Up to 13 Hours (3100mAh)" },
      { label: "Weight", value: "890g (Gimbal)" },
    ],
    inStock: true,
  },
  {
    id: "act-insta360-x6",
    slug: "insta360-x6",
    name: "Insta360 X6",
    categorySlug: "action-gimbals",
    categoryName: "Action & Gimbals",
    tagline: "Dual 1/1.1-Inch 8K 50fps 360° • Dolby Vision & FlowState",
    description:
      "Capturing every angle simultaneously with dual custom Sony 1/1.1-inch square sensors, the Insta360 X6 shoots 8K 50fps 360° video, 120MP 360° stills, native Dolby Vision, and 20m waterproof rugged adventures.",
    badge: "8K 360°",
    image: "/products/insta360-x6.webp",
    gallery: ["/products/insta360-x6.webp"],
    specs: [
      { label: "Sensors", value: "Dual 1/1.1-inch Custom CMOS" },
      { label: "360 Video", value: "8K at 50/48/30fps (10-bit)" },
      { label: "Photo", value: "120MP 360° / 42MP Single-Lens" },
      { label: "Stabilization", value: "FlowState & 360° Horizon Lock" },
      { label: "Waterproof", value: "20m (66 ft)" },
      { label: "Weight", value: "196g" },
    ],
    inStock: true,
  },
  {
    id: "act-gopro-hero13",
    slug: "gopro-hero13-black",
    name: "GoPro HERO13 Black",
    categorySlug: "action-gimbals",
    categoryName: "Action & Gimbals",
    tagline: "5.3K 60fps Action Camera • HB-Series Smart Lens Mods",
    description:
      "GoPro's signature rugged action camera pairs 5.3K60 video and HyperSmooth 6.0 stabilization with smart-detect HB-Series lens mods, magnetic latch mounting, and a high-capacity 1900mAh Enduro battery.",
    image: "/products/gopro-hero13-black.jpg",
    gallery: ["/products/gopro-hero13-black.jpg"],
    specs: [
      { label: "Video", value: "5.3K 60fps / 4K 120fps / 2.7K 240fps" },
      { label: "Photo", value: "27MP (1/1.9-inch Sensor)" },
      { label: "Stabilization", value: "HyperSmooth 6.0 w/ Horizon Lock" },
      { label: "Lens System", value: "HB-Series Smart Lens Mod Support" },
      { label: "Waterproof", value: "10m (33 ft) Native" },
      { label: "Weight", value: "154g" },
    ],
    inStock: true,
  },

  // --- STUDIO LIGHTING ---
  {
    id: "lgt-godox-ad600pro2",
    slug: "godox-ad600pro-ii",
    name: "Godox AD600Pro II",
    categorySlug: "studio-lighting",
    categoryName: "Studio Lighting",
    tagline: "600Ws Outdoor TTL Strobe • 0.01s Recycle & One-Tap X3 Sync",
    description:
      "A 600Ws battery-powered outdoor monolight featuring rapid 0.01–0.9s recycling, a 40W bi-color LED modeling lamp, Freeze Mode down to 1/11,760s, and instant One-Tap Sync with the Godox X3 trigger.",
    badge: "Pro Strobe",
    image: "/products/godox-ad600pro-ii.jpg",
    gallery: ["/products/godox-ad600pro-ii.jpg"],
    specs: [
      { label: "Flash Power", value: "600Ws (10-Stop 1/1 to 1/512)" },
      { label: "Recycle Time", value: "0.01 – 0.9 Seconds" },
      { label: "Modeling Lamp", value: "40W Bi-Color LED (2800K–6000K)" },
      { label: "Wireless", value: "2.4GHz X System / X3 One-Tap Sync" },
      { label: "Flash Output", value: "Up to 360 Full-Power Flashes" },
    ],
    inStock: true,
  },
  {
    id: "lgt-godox-sl150iii",
    slug: "godox-sl150iii",
    name: "Godox SL150III",
    categorySlug: "studio-lighting",
    categoryName: "Studio Lighting",
    tagline: "150W 5600K Daylight COB LED • CRI 96+ & Silent Fan Mode",
    description:
      "A reliable daylight-balanced studio COB video light outputting 73,600 Lux at 1m with CRI 96 / TLCI 97 accuracy, silent mode fan shutoff for audio sets, 8 FX modes, and a universal Bowens mount.",
    image: "/products/godox-sl150iii.webp",
    gallery: ["/products/godox-sl150iii.webp"],
    specs: [
      { label: "Power Output", value: "150W (160W Strong Mode)" },
      { label: "Color Temperature", value: "5600K Daylight (±200K)" },
      { label: "Photometrics", value: "73,600 Lux @ 1m (w/ Reflector)" },
      { label: "Color Accuracy", value: "CRI 96+ / TLCI 97+" },
      { label: "Mount", value: "Bowens S-Type" },
      { label: "Weight", value: "2.8 kg" },
    ],
    inStock: true,
  },
  {
    id: "lgt-aputure-storm-300x",
    slug: "aputure-storm-300x",
    name: "Aputure STORM 300x",
    categorySlug: "studio-lighting",
    categoryName: "Studio Lighting",
    tagline: "Bi-Color Point-Source LED • Pro Bowens Mount & DMX",
    description:
      "Built for cinema and commercial film crews, Aputure's high-output tunable point-source LED delivers high-SSI daylight-to-tungsten fidelity, stepless dimming, Sidus Link and 5-pin DMX512 control, and locking Bowens modifiers.",
    badge: "Cinema LED",
    image: "/products/aputure-storm-300x.webp",
    gallery: ["/products/aputure-storm-300x.webp"],
    specs: [
      { label: "Light Class", value: "300W–350W Bi-Color Point-Source" },
      { label: "Color Control", value: "Tunable Bi-Color CCT + High SSI" },
      { label: "Control", value: "Sidus Link, 2.4GHz & 5-Pin DMX512" },
      { label: "Mount", value: "Locking Bowens S-Mount" },
      { label: "Power", value: "AC & Multi-Voltage Battery Box" },
    ],
    inStock: true,
  },
  {
    id: "lgt-amaran-200x-s",
    slug: "amaran-200x-s",
    name: "Amaran 200x S",
    categorySlug: "studio-lighting",
    categoryName: "Studio Lighting",
    tagline: "200W High-SSI Bi-Color LED • 2700K–6500K & TLCI 98+",
    description:
      "Upgraded with dual-blue high-SSI LED emitters for ultra-accurate skin tones, the Amaran 200x S delivers 45,400 Lux at 1m, 2700K–6500K bi-color tuning, silent active cooling, and Sidus Link Bluetooth app control.",
    image: "/products/amaran-200x-s.jpg",
    gallery: ["/products/amaran-200x-s.jpg"],
    specs: [
      { label: "Power Output", value: "200W Bi-Color COB LED" },
      { label: "Color Range", value: "2,700K – 6,500K" },
      { label: "Color Accuracy", value: "CRI 95+ / TLCI 98+ / SSI 90+" },
      { label: "Photometrics", value: "45,400 Lux @ 1m (Hyper Reflector)" },
      { label: "Mount", value: "Universal Bowens S-Mount" },
      { label: "Weight", value: "1.56 kg (Lamp Head)" },
    ],
    inStock: true,
  },
  {
    id: "lgt-amaran-300c",
    slug: "amaran-300c",
    name: "Amaran 300c",
    categorySlug: "studio-lighting",
    categoryName: "Studio Lighting",
    tagline: "300W Full-Color RGBWW LED • 360° HSI & 2500K–7500K",
    description:
      "A 300W full-color RGBWW Bowens-mount monolight covering over 90% of the Rec.2020 color space, complete with 2500K–7500K CCT tuning, green-magenta shift, 360° HSI control, and silent active cooling.",
    badge: "RGBWW Full Color",
    image: "/products/amaran-300c.webp",
    gallery: ["/products/amaran-300c.webp"],
    specs: [
      { label: "Power Output", value: "300W RGBWW Full-Color LED" },
      { label: "Color Range", value: "2,500K – 7,500K + 360° HSI" },
      { label: "Color Accuracy", value: "CRI 95+ / TLCI 95+ / >90% Rec.2020" },
      { label: "Photometrics", value: "26,580 Lux @ 1m" },
      { label: "Mount", value: "All-Metal Bowens Mount" },
      { label: "Weight", value: "2.63 kg (Lamp Head)" },
    ],
    inStock: true,
  },

  // --- AUDIO & MICROPHONES ---
  {
    id: "aud-rode-wireless-pro",
    slug: "rode-wireless-pro",
    name: "RØDE Wireless PRO",
    categorySlug: "audio-microphones",
    categoryName: "Audio & Microphones",
    tagline: "Dual-Channel 32-Bit Float • Built-In Timecode & 260m Range",
    description:
      "RØDE's flagship dual-channel wireless microphone kit offers 32GB onboard 32-bit float recording per transmitter, integrated timecode sync, GainAssist, two Lavalier II mics, and a smart charging case.",
    badge: "32-Bit Float",
    image: "/products/rode-wireless-pro.png",
    gallery: ["/products/rode-wireless-pro.png"],
    specs: [
      { label: "System", value: "2 Transmitters + 1 Dual Receiver" },
      { label: "Onboard Recording", value: "32GB / 32-Bit Float (40+ Hours)" },
      { label: "Range", value: "Up to 260m (Series IV 2.4GHz)" },
      { label: "Sync", value: "Built-In Timecode Generator" },
      { label: "Battery", value: "7 hrs per charge (21 hrs w/ Case)" },
    ],
    inStock: true,
  },
  {
    id: "aud-dji-mic-3",
    slug: "dji-mic-3",
    name: "DJI Mic 3",
    categorySlug: "audio-microphones",
    categoryName: "Audio & Microphones",
    tagline: "Dual-Band 400m Wireless • 32-Bit Float & Adaptive Gain",
    description:
      "Supporting up to 4 transmitters to 1 receiver with dual-band 2.4GHz/5.8GHz anti-interference, DJI Mic 3 delivers 400m range, 32-bit float internal backup, two-stage active noise cancellation, and integrated timecode.",
    badge: "New Release",
    image: "/products/dji-mic-3.png",
    gallery: ["/products/dji-mic-3.png"],
    specs: [
      { label: "Transmission", value: "2.4GHz & 5.8GHz Dual-Band (400m)" },
      { label: "Recording", value: "32-Bit Float & 24-Bit Internal" },
      { label: "Noise Control", value: "2-Stage Active Noise Cancellation" },
      { label: "Sync", value: "Integrated Timecode + Touchscreen RX" },
      { label: "Battery", value: "Up to 8 hrs TX (Multi-day w/ Case)" },
    ],
    inStock: true,
  },
  {
    id: "aud-rode-videomic-ntg",
    slug: "rode-videomic-ntg",
    name: "RØDE VideoMic NTG",
    categorySlug: "audio-microphones",
    categoryName: "Audio & Microphones",
    tagline: "Hybrid Analog/USB-C Shotgun • Broadcast Supercardioid",
    description:
      "Bringing studio NTG acoustic clarity to cameras, smartphones, and computers, the VideoMic NTG features an auto-sensing 3.5mm/USB-C output, stepless gain knob, -20dB safety channel, and 30+ hour USB-C rechargeable battery.",
    badge: "Broadcast Grade",
    image: "/products/RØDE VideoMic NTG.png",
    gallery: ["/products/RØDE VideoMic NTG.png"],
    specs: [
      { label: "Polar Pattern", value: "Supercardioid Condenser" },
      { label: "Frequency Range", value: "20Hz – 20kHz" },
      { label: "Connectivity", value: "Auto-Sensing 3.5mm TRS/TRRS & USB-C" },
      { label: "Safety", value: "-20dB Pad & -20dB Safety Channel" },
      { label: "Battery", value: "30+ Hours Built-In Li-Ion" },
    ],
    inStock: true,
  },
  {
    id: "aud-dji-mic-mini",
    slug: "dji-mic-mini",
    name: "DJI Mic Mini",
    categorySlug: "audio-microphones",
    categoryName: "Audio & Microphones",
    tagline: "10g Featherweight Wireless • 400m Range & 48hr Case",
    description:
      "Weighing just 10 grams per transmitter, DJI Mic Mini pairs effortlessly via Bluetooth or OsmoAudio directly to Pocket 3 and Action cameras, delivering two-stage noise cancellation and up to 48 hours of total battery life.",
    image: "/products/dji-mic-mini.png",
    gallery: ["/products/dji-mic-mini.png"],
    specs: [
      { label: "Transmitter Weight", value: "~10g Ultra-Compact" },
      { label: "Range", value: "Up to 400m (2.4GHz + BT 5.3)" },
      { label: "Max SPL", value: "120 dB SPL" },
      { label: "Noise Control", value: "2-Stage Active Noise Cancellation" },
      { label: "Battery", value: "11.5 hrs TX (48 hrs w/ Charging Case)" },
    ],
    inStock: true,
  },
  {
    id: "aud-rode-videomic-go-ii",
    slug: "rode-videomic-go-ii",
    name: "RØDE VideoMic GO II",
    categorySlug: "audio-microphones",
    categoryName: "Audio & Microphones",
    tagline: "33g Battery-Free Shotgun • Dual 3.5mm TRS & USB-C",
    description:
      "Ultra-lightweight directional audio with zero batteries required. Powered directly via camera plug-in power or USB-C bus power, the VideoMic GO II includes a HELIX isolation mount and full RØDE Central DSP compatibility.",
    image: "/products/rode-videomic-go-ii.png",
    gallery: ["/products/rode-videomic-go-ii.png"],
    specs: [
      { label: "Polar Pattern", value: "Supercardioid Condenser" },
      { label: "Power", value: "Battery-Free (Plug-in / USB-C Bus)" },
      { label: "Connectivity", value: "3.5mm TRS & USB-C Digital" },
      { label: "Mount", value: "HELIX Isolation Shockmount Included" },
      { label: "Weight", value: "33g (Mic Only) / 89g Kit" },
    ],
    inStock: true,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.slug.toLowerCase() === slug.toLowerCase());
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug.toLowerCase() === categorySlug.toLowerCase());
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
}

