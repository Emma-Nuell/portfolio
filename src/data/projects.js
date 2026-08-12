// ——— Cartsy ———
import cartsy1 from '../assets/cartsy/Screenshot1.png'
import cartsy2 from '../assets/cartsy/Screenshot2.png'
import cartsy3 from '../assets/cartsy/Screenshot3.png'
import cartsy4 from '../assets/cartsy/Screenshot4.png'
import cartsy5 from '../assets/cartsy/Screenshot5.png'

// ——— Wheelchair ———
import wheelchairFront from '../assets/wheelchair/wheelchair_front.jpg'
import wheelchairSide from '../assets/wheelchair/wheelchair_side.jpg'
import wheelchairTop from '../assets/wheelchair/wheelchair_top.jpg'
import glove from '../assets/wheelchair/glove.jpg'

// ——— CeresVera (Hackathon) ———
import hack1 from '../assets/hackathon/screenshot1.png'
import hack2 from '../assets/hackathon/screenshot2.png'
import hack3 from '../assets/hackathon/screenshot3.png'
import hack4 from '../assets/hackathon/screenshot4.png'
import hack5 from '../assets/hackathon/screenshot5.png'

// ——— Freelance (real screenshots) ———
const freelanceImages = [
  "https://res.cloudinary.com/dtamm3ss1/image/upload/v1786544328/jw72wxlewsb5erqq4drr.png",
  "https://res.cloudinary.com/dtamm3ss1/image/upload/v1786544331/bti6rpivq0g5y3jl6ldr.png",
  "https://res.cloudinary.com/dtamm3ss1/image/upload/v1786544330/iyejqrmjxsbvcweqoyy9.png",
  "https://res.cloudinary.com/dtamm3ss1/image/upload/v1786544331/yg6oocacm1xdfe2t68o4.png",
  "https://res.cloudinary.com/dtamm3ss1/image/upload/v1786544331/mizn6otqjk0mcikxhyve.png",
  "https://res.cloudinary.com/dtamm3ss1/image/upload/v1786544329/djshkligfhvuhpy0wzjk.png",
  "https://res.cloudinary.com/dtamm3ss1/image/upload/v1786544331/cdkjt3lmkf1ba5ietjym.png",
  "https://res.cloudinary.com/dtamm3ss1/image/upload/v1786544329/ixpnuhqpnurxg3ff5m6n.png",
  "https://res.cloudinary.com/dtamm3ss1/image/upload/v1786544329/vf6ytrxp5nmufvva1fqp.png",
  "https://res.cloudinary.com/dtamm3ss1/image/upload/v1786544328/duwpbegqww9yopwetkrk.png",
  "https://res.cloudinary.com/dtamm3ss1/image/upload/v1786544328/cleeymbfbx09grho7cva.png"
];

export const projects = [
  {
    id: 'cartsy',
    title: 'Cartsy',
    subtitle: 'From vendor to student in one tap.',
    year: '2024–Present',
    role: 'Founder & Full-Stack Developer',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Paystack', 'Cloudinary'],
    isLive: true,
    liveUrl: 'https://cartsy.ng',
    githubUrl: 'https://github.com/Emma-Nuell/cartsy.git',
    problem:
      "Campus vendors at ABUAD had no online storefront. Students scrolled WhatsApp statuses and Instagram stories hoping to find what they needed, then negotiated via DM with no guarantee of availability, price, or delivery. Vendors lost sales they never knew existed.",
    approach:
      "I built Cartsy from zero — a full multi-vendor e-commerce platform where campus and local vendors create verified storefronts, list products with real photos, and process orders backed by Paystack. The frontend is React with responsive category navigation. The backend runs Node.js and Express, with MongoDB for the product catalogue, user accounts, and order management. Vendors get their own dashboard to track inventory, manage orders, and view sales. Product images go through Cloudinary. The entire checkout flow — cart, delivery calculation, payment — works end-to-end.",
    result:
      "Live at cartsy.ng. Real vendors onboarded, real products listed, real money moving through the platform.",
    images: [cartsy1, cartsy2, cartsy3, cartsy4, cartsy5],
  },
  {
    id: 'wheelchair',
    title: 'Gesture-Controlled Smart Wheelchair',
    subtitle: 'A hand tilts. A chair turns.',
    year: '2026',
    role: 'Lead Engineer — Final Year Project',
    tags: ['ESP32', 'ESP-NOW', 'MPU-6050', 'L298N', 'C/C++', 'Embedded Systems'],
    isLive: false,
    problem:
      "Standard powered wheelchairs use joysticks. For users with limited grip strength, tremors, or restricted hand dexterity, a joystick is a barrier rather than a tool. The interface assumes a capability the user doesn't have.",
    approach:
      "I designed a gesture-controlled alternative. An MPU-6050 accelerometer sits in a wearable glove, reading the user's hand tilt along two axes. An ESP32 on the glove samples these angles and transmits them over ESP-NOW — a peer-to-peer wireless protocol that needs no Wi-Fi router or internet connection. A second ESP32 on the wheelchair receives the tilt data and maps it to motor commands: forward/backward speed and left/right differential steering via L298N H-bridge drivers. Tilt your hand forward, the chair moves forward. Tilt right, the right motor slows and the chair turns. Flatten your hand, everything stops.",
    result:
      "Working prototype with sub-100ms gesture-to-motion latency. Presented as my final-year Mechatronics Engineering project at ABUAD.",
    images: [wheelchairFront, wheelchairSide, wheelchairTop, glove],
  },
  {
    id: 'ceresvera',
    title: 'CeresVera',
    subtitle: 'Point a phone at a leaf.',
    year: '2026',
    role: 'Team Member — Interswitch Hackathon',
    tags: ['Python', 'React', 'AI/ML', 'Image Classification'],
    isLive: true,
    liveUrl: 'https://ceresvera.onrender.com',
    problem:
      "Smallholder farmers across Nigeria lose significant crop yield to diseases they can't identify in time. By the time symptoms are obvious enough to act on, the damage is done — and most farmers don't have access to agronomists.",
    approach:
      "At the Interswitch-sponsored hackathon at ABUAD, our team built CeresVera: an AI-powered tool that identifies plant diseases from a single photo. A farmer uploads an image of a diseased leaf, and the model returns the disease name, severity assessment, and recommended treatment. The frontend is React, the classification model runs on a Python backend, and we included a searchable database of crop diseases and pests for reference.",
    result:
      "Placed 3rd at the Interswitch Hackathon, ABUAD. Deployed and accessible at ceresvera.onrender.com.",
    images: [hack1, hack2, hack3, hack4, hack5],
  },
  {
    id: 'freelance',
    title: 'Freelance & Client Work',
    subtitle: 'Different clients, different problems, same approach: build it right.',
    year: '2024–Present',
    role: 'Freelance Developer & Engineer',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'ESP32', 'Arduino', 'Figma', 'REST APIs'],
    isLive: true,
    problem:
      "Across multiple freelance engagements, each client brought a different challenge: a small business needed a working e-commerce platform to sell online, an events company needed a booking system that could handle ticketing and seat management, and a hardware client needed embedded firmware for a sensor-based monitoring system. No two projects shared the same requirements, timeline, or tech stack.",
    approach:
      "I scoped each project independently, chose the right tools for the job, and delivered end-to-end. For web clients, that meant React frontends with Node.js/Express backends, MongoDB or MySQL for data, and third-party integrations like payment gateways and cloud storage. For embedded projects, it meant ESP32 or Arduino firmware, sensor calibration, and reliable wireless communication. Every project included deployment, testing, and handoff documentation. McLily — one of the earliest client builds — was a fully functional e-commerce site that sharpened the same skills I later used to build Cartsy.",
    result:
      "Multiple client projects delivered and running in production. Built a reputation for handling the full scope — from design handoff to deployment — whether the deliverable was a website, a booking system, or a piece of hardware.",
    images: freelanceImages,
  },
] 
