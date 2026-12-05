# Pramod Chandima — Web Developer Portfolio

Hi, I'm **Pramod Chandima** — a Computer Science undergraduate at Uva Wellassa University of Sri Lanka and a passionate web developer. I turn ideas into digital reality by building modern, functional, and user-centric websites and full-stack applications.

## About

I bridge the gap between complex ideas and seamless digital solutions. My experience spans e-commerce platforms, lifestyle web stores, and management systems. I care about clean, efficient code and designs that are both visually appealing and highly functional — whether you're a small business needing a web presence or an entrepreneur with a big idea.

## What I Offer

- Full-Stack Web Development (React, Node.js, PHP)
- Product Catalog & Inventory systems with custom admin panels
- Responsive, mobile-first websites
- UI/UX strategy and prototyping
- Performance optimization & SEO
- Maintenance, support, and tech consultation
- Database design & management

## Tech Stack

- **Frontend & Mobile:** TypeScript, JavaScript, Next.js, React, Flutter, HTML5/CSS3, Tailwind CSS
- **Backend:** Node.js, Python, Java, PHP, Vercel
- **Databases:** MySQL, PostgreSQL, Supabase, SQLite
- **Tools:** Git, GitHub, VS Code, RESTful APIs

## Featured Projects

- Mobile HUB · Fashion HUB · Tour Management System · EventX · E-Commerce Web Application · E-Class Educational System

Browse them all in the [portfolio](https://github.com/pramodchandima/my-portfolio) or on the live site.

## Get In Touch

Have a project in mind? Let's bring your vision to life.

- Email: chandimapramod6@gmail.com
- GitHub: https://github.com/pramodchandima
- LinkedIn: https://www.linkedin.com/in/pramod-fernando/

A copy of my CV is available in `images/Pramod Chandima CV.pdf`.

## Running the Site

It's a static site — no build step. Serve the site over HTTP because shared fragments are loaded with `fetch()`; opening `index.html` directly as a `file://` URL will not load those fragments:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Code Structure

- `projects-data.js` stores project content shared by every project view.
- `project-components.js` renders the featured, catalog, related, and detail project markup.
- `service-cards.js` renders the service list from a single data array.
- `script.js` contains shared reveal and motion setup; independent interactions are kept in feature scripts such as `section-rail.js`, `scroll-ruler.js`, and `media-reveal.js`.
- `style.css` is the stylesheet entry point and imports the ordered files in `styles/`.
