# BOOPATHI — 3D Interactive Portfolio

A six-page, responsive personal portfolio built with Vite, HTML, CSS, JavaScript, Three.js and GSAP.

## Pages
- Home: profile portrait, interactive 3D orbital scene and rotating TV-style introduction
- About: personal profile, education and career vision
- Skills: Python and DSA (beginner), plus Digital Toolkit
- Projects: two concepts and one completed portfolio project
- Hall of Honour: UPCOMING
- Contact: interactive traffic light, friendly robot mascot and validated contact form

## Development
- Node.js 20.19+ or 22.12+
- `npm install`
- `npm run dev`
- `npm run build`

## Safety and performance
- No API secrets are stored in frontend code.
- Contact form uses FormSubmit; its first-time email activation and live delivery must be tested before public launch.
- The 3D scene is decorative and has a reduced-motion fallback.
- Theme selection is stored locally in the visitor's browser.
- The contact form asks only for name, email and message.

## Deployment
Deploy the Vite project on Vercel with build command `npm run build` and output directory `dist`.
