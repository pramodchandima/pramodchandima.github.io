(() => {
const services = [
  ['fas fa-code', 'Full-Stack Web Development', 'Custom-built websites and web applications tailored to your business goals. I specialize in building robust systems using modern frameworks like React, Node.js, and PHP.'],
  ['fas fa-boxes', 'Product Catalog & Inventory', 'Digital solutions to showcase your products effectively. I build custom admin panels where you can easily manage products, categories, and descriptions.'],
  ['fas fa-mobile-alt', 'Responsive & Mobile-First', 'Websites that look stunning and function perfectly on every device—desktops, tablets, and smartphones. Guaranteed 100% mobile-friendly layouts.'],
  ['fas fa-paint-brush', 'UI/UX Strategy & Prototyping', 'User-centric designs focused on intuitive navigation and engagement. I bridge the gap between complex functionality and a clean, aesthetic interface.'],
  ['fas fa-rocket', 'Performance & SEO', 'Lightning-fast loading speeds and search-engine-friendly code to ensure your website ranks higher on Google and provides a smooth user experience.'],
  ['fas fa-tools', 'Maintenance & Support', 'Regular updates, performance checks, and bug fixes to keep your digital presence secure and up-to-date at all times.'],
  ['fas fa-lightbulb', 'Strategic Tech Consultation', 'Guiding businesses to choose the right technology stack for long-term scalability, security, and sustainable future growth.'],
  ['fas fa-database', 'Database Design & Management', 'Architecting secure, efficient database structures to handle complex business data and user information with high performance.']
];

document.querySelectorAll('[data-service-cards]').forEach((grid) => {
  grid.innerHTML = services.map(([icon, title, description], index) => `<article class="service-card" data-aos="zoom-in" data-aos-delay="${(index + 1) * 100}">
    <i class="${icon}" aria-hidden="true"></i>
    <h3>${title}</h3>
    <p>${description}</p>
  </article>`).join('');
});
})();
