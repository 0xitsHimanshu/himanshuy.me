
# himanshuy.me

A modern, personal portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design:** Fully mobile-friendly and accessible.
- **Personal Branding:** Showcases your skills, experience, and projects.
- **Technology Stack:**
  - Next.js (React framework)
  - TypeScript (type safety)
  - Tailwind CSS (utility-first styling)
  - Framer Motion (animations)
- **Custom Components:**
  - Navbar, Footer, Introduction, Skills, Experience, Projects, Resume Button, and more.
- **Asset Management:** Organized assets for images, logos, and sounds.
- **Easy Deployment:** Ready for Vercel or any modern hosting platform.

## Getting Started

1. **Clone the repository:**
	```sh
	git clone https://github.com/0xitsHimanshu/himanshuy.me.git
	cd himanshuy.me
	```
2. **Install dependencies:**
	```sh
	npm install
	# or
	bun install
	```
3. **Configure environment variables:**
	- Copy `.env` to `.env.local` and fill in your personal details (Discord ID, resume link, social links, etc.).
	- No WebSocket URL is needed (chat feature removed).
4. **Run the development server:**
	```sh
	npm run dev
	# or
	bun run dev
	```
	Open [http://localhost:3000](http://localhost:3000) to view your site.

## Folder Structure

- `app/` — Main application pages and layout
- `components/` — Reusable UI and section components
- `assests/` — Images, logos, and sounds
- `constants/` — Navigation and project data
- `lib/` — Utility functions and types
- `public/` — Static files

## Customization

- Update your information in `.env.local` and `constants/` files.
- Add or update images/logos in `assests/`.
- Modify components in `components/` to personalize sections.

## Deployment

- Deploy easily to [Vercel](https://vercel.com/) (recommended) or any platform supporting Next.js.
- Configure your environment variables in the deployment dashboard.

