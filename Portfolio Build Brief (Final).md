Portfolio Build Brief (Final)

Hand this directly to your coding agent as the spec. It includes positioning, content, design direction, Three.js integration, stack, and all assets you’ll need to gather before building.

1. Positioning (read this first — it should shape every decision below)
   This is not a generic "web dev portfolio." The subject is a mechatronics engineer who happens to be very good at full-stack web development — someone who moves between code, hardware, and AI. The site should feel like it belongs to someone who builds systems, not just interfaces. Every design and content decision should reinforce that range instead of hiding it behind a template that looks like every other bootcamp-grad portfolio.

The single sentence to keep visible in your head while building: input becomes signal becomes action — a gesture becomes a wireless command becomes a wheelchair turning; a vendor's product becomes a listing becomes a sale. That idea is the thread. It's also where the Three.js piece comes from (Section 4) — not decoration, but the actual subject.

2. Content — sections, real case studies, and engineering experience
   Don't use placeholder/lorem content. Use the real project material below; expand it into full case studies (problem → approach → result) rather than tech-stack tag lists.

Hero
One identity line, not a job title. Something like: "I build things that turn signals into action — on a board, in a browser, or in the field." (Rewrite in your own voice — don’t ship this verbatim.)

Primary CTA: view work. Secondary: contact / résumé download.

Selected Work — feature 3–4 of these, each as a real case study
Cartsy (cartsy.ng) — founded and built a multi-vendor e-commerce platform connecting campus/local vendors to nearby student customers. Live, real vendors and orders. This is the strongest "I ship real products" proof point — lead with it.

Gesture-Controlled Smart Wheelchair — final year project. ESP32-based differential steering, ESP-NOW wireless gesture transmission. This is the strongest hardware/engineering proof point, and the thematic anchor for the whole site.

AI Plant Disease Detector (Interswitch Hackathon, ABUAD, 3rd place) — team-built AI tool that identifies plant disease from farmer-uploaded images. Strongest AI proof point.

(Optional) McLily or the NUESA site/event platforms — if a 4th distinct story is wanted (e.g. to show range into events/booking systems).

Each case study needs: the problem it solved, the actual build decisions (not just a stack badge list), and a real outcome (live and operating, placed 3rd, etc). Gather screenshots/photos/short demo clips for each — especially the wheelchair, which is the most visually distinctive project.

Engineering Experience / Timeline (new – your through-line)
A concise, monospace-styled timeline that shows the full breadth of your journey — not hidden away in the About, but presented as an engineer’s log. Each entry gets a year, a one-line role, and a brief factual description.

2023 – Full-Stack Foundation (HIIT): Completed full-stack web development course. Started React later that year.

2024 – Freelance & First Products: Built McLily and several client websites; deepened React/Node skills.

2024 (IT) – Baun Robotics: Worked on Arduino/ESP projects; exposed to AI training and development on an offline-first teaching AI.

2025 (SIWES 1) – Innoson Motors Manufacturing: Studied automobile systems end-to-end; hands-on experience on the factory floor.

2025 (SIWES 2) – NCAIR: Advanced Python, group AI projects, team collaboration practices.

2025–2026 – NUESA Technical Committee Lead: Built and maintained college-wide projects including the ABUAD NUESA website.

2026 – Huawei Datacom & AI Courses: Completed both certifications; solidified networking/AI fundamentals.

2026 – Final Year Project & Hackathon: Built the gesture-controlled wheelchair; placed 3rd in the Interswitch hackathon with an AI plant disease detector.

Presentation: Use a vertical timeline with monospace dates (--muted), short descriptive text, and perhaps tiny --signal dots for ongoing/live items (like Cartsy running live). This section bridges your degree, hands-on hardware stints, and shipped software — it proves the positioning.

Stack — skip percentage skill bars
Group by what you actually ship with:

Frontend – React, JavaScript, TypeScript, HTML/CSS, React Router, Figma basics

Backend – Node.js, Express.js, MongoDB, MySQL, REST APIs, authentication

Hardware & Embedded – ESP32, Arduino, microcontrollers and sensors, basic networking

AI & Tools – Python, AI (theory + applied), n8n, Git, Postman, Cloudinary, Paystack, CI/CD basics

Familiar – Next.js (basics), Docker (basics), AWS (basics), React Native (basics)

No percentages, no skill bars. Present as compact monospace labels/tags.

About
Short, in your voice: mechatronics engineering graduate (CGPA 4.35, ABUAD), the through-line between hardware and software, what you're looking to build next. Mention openness to AI/robotics focused roles.

Contact
Direct: email([EMAIL_ADDRESS]), LinkedIn(https://www.linkedin.com/in/mcpaul-okoye-8246a7419?trk=contact-info), GitHub(https://github.com/Emma-Nuell), résumé link. No contact form unless you want one.

3. Design direction
   Per current design conventions, avoid the three looks every AI-generated site defaults to right now: (1) cream background + serif display + terracotta accent, (2) near-black + single neon accent, (3) broadsheet/hairline-rule newspaper layout. Build something that looks like it came out of a lab notebook crossed with a well-made product site.

Palette (define as CSS variables — don’t freehand hex values in components)
text
--ink #0B132B (deep ink-blue base — like circuit-board navy)
--surface #141C35 (slightly lifted panel surface)
--paper #EDEDE9 (off-white for light sections / body text on dark)
--copper #C97B3D (primary accent, used sparingly for CTAs and the signature element)
--signal #3EB489 (secondary accent, used only for "active/live" indicators — treat it like an LED)
--muted #8A93AC (secondary text on dark)
Typography
Display: Space Grotesk or General Sans — technical character, confident scale.

Body: Inter — clean, highly legible support role.

Utility/Monospace: JetBrains Mono or IBM Plex Mono — for dates, labels, stack tags, and metadata. This is what reads as “engineer.”

Layout concept
Hero: full-viewport, Three.js scene as visual centerpiece (Section 4), identity line overlaid or beside it.

Case studies: full-width or near-full-width blocks, generous vertical space, real screenshots/photos, monospace metadata line (year, role, stack) above each write-up.

Skip numbered markers (01/02/03) — the projects aren't a strict sequence.

Signature element: the hero’s interactive piece is the one place to spend visual boldness. Keep the rest of the site quiet and disciplined — no extra particle effects or scroll gimmicks.

4. Three.js — what it's actually for here
   Don't scatter 3D everywhere. Use it in exactly one place, tied directly to the real subject matter:

Hero signature piece — "gesture becomes signal." A minimal WebGL scene where cursor movement (or touch drag on mobile) is traced as a live, glowing line or wireframe path — visually evoking a signal trace / oscilloscope readout. a physical gesture becomes a transmitted signal becomes an action.

Implementation notes:

Use React Three Fiber + drei (not vanilla Three.js) for easy integration with the React stack.

Geometry: a simple line/curve following pointer input, with subtle glow/bloom postprocessing.

Respect prefers-reduced-motion: fall back to a static version or a subtle looping ambient animation.

Mobile/low-power fallback: code-split the Three.js scene; provide a lighter/static version on low-end devices.

No 3D anywhere else on the site.

5. Recommended stack
   React + Vite (fast dev loop, matches your existing comfort)

React Three Fiber + drei for the hero scene

Tailwind CSS for layout/utility styling — wire the token system above in as CSS custom properties, not hardcoded hex values scattered through components

Deploy: Render(free tier)

6. Copy tone
   Plain, direct, first person, active voice. Describe what was built and what it does, not what it “leverages” or “utilizes.” No filler like “passionate about technology” — the projects and timeline should do that work. Each case study should read like you're explaining it to another engineer, not selling it to a recruiter.

7. Before building — what to gather
   Real screenshots or a short clip of Cartsy in use src/assets/cartsy/ 

Photos or a short clip of the wheelchair (this is the single most distinctive visual asset — prioritize it) src/assets/wheelchair/

Any visual from the Interswitch hackathon project/demo src/assets/hackathon

Final GitHub (https://github.com/Emma-Nuell/cartsy.git) and LinkedIn (https://www.linkedin.com/in/mcpaul-okoye-8246a7419?trk=contact-info) URLs

Decision: whether the About section mentions you're actively job-hunting post-NYSC-wait, or stays purely portfolio-toned(can you create wording for both instances and maybe i can comment or select the one that is active for people to read)

Build order: hero + one full case study (Cartsy, since it’s live and has the most material) first to validate the design direction, then fill in the remaining case studies and timeline once that’s approved.
