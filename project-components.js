/* Small vanilla renderers shared by the home, projects, and detail pages. */
window.ProjectComponents = (() => {
  const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);

  function renderTags(tags = []) {
    return tags.map((tag) => {
      const icon = tag.icon ? `<i class="${escapeHTML(tag.icon)} ${escapeHTML(tag.color || '')}"></i> ` : '';
      return `<span class="tech-tag">${icon}${escapeHTML(tag.label)}</span>`;
    }).join('');
  }

  function renderProjectCard(project, { variant = 'catalog', index = 0, currentId = '' } = {}) {
    const related = variant === 'related';
    const animation = variant === 'featured'
      ? ` data-aos="fade-up" data-aos-delay="${Math.min((index + 1) * 100, 600)}"`
      : '';
    const current = project.id === currentId;
    const features = !related
      ? `<ul class="project-features">${project.cardFeatures.map((feature) => `<li><i class="fas fa-check ${escapeHTML(project.accent)}"></i> ${escapeHTML(feature)}</li>`).join('')}</ul>`
      : '';
    const description = related ? project.relatedDescription : project.cardDescription;
    const heading = related ? (project.relatedTitle || project.title) : project.title;

    const relatedState = related && current ? ' is-current-project' : '';
    return `<a href="project-detail.html?project=${encodeURIComponent(project.id)}" class="bento-card ${related ? 'related-project-card' : 'project-card group'}${relatedState}" data-project="${escapeHTML(project.id)}" aria-label="View ${escapeHTML(project.title)} details"${animation}${current ? ' aria-current="page"' : ''}>
      <div class="project-img bg-slate-800 relative overflow-hidden">
        <img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt)}" loading="lazy" decoding="async" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
        <div class="img-overlay"><span class="overlay-text">View Details</span></div>
      </div>
      <div class="project-content">
        <div><h3 class="${escapeHTML(project.accent)}">${escapeHTML(heading)}</h3>
          <p class="bento-desc">${escapeHTML(description)}</p>
          ${related ? '' : `<div class="bento-tags">${renderTags(project.technologies)}</div>`}
        </div>
        ${features}
      </div>
    </a>`;
  }

  function renderGrid(container, variant = 'catalog', currentId = '') {
    const projects = window.PORTFOLIO_PROJECTS || [];
    container.innerHTML = projects.map((project, index) => renderProjectCard(project, { variant, index, currentId })).join('');
  }

  function renderGallery(project) {
    const detail = project.detail;
    if (detail.gallery) {
      return `<div class="project-image-gallery">
        <img class="project-gallery-main" src="${escapeHTML(detail.gallery.main)}" alt="${escapeHTML(detail.gallery.mainAlt)}" loading="eager">
        <button class="project-gallery-thumb" type="button" data-project-gallery-toggle aria-label="Show ${escapeHTML(detail.gallery.thumbAlt)}">
          <img src="${escapeHTML(detail.gallery.thumb)}" alt="${escapeHTML(detail.gallery.thumbAlt)}" loading="lazy">
        </button>
      </div>`;
    }
    return `<img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt)}">`;
  }

  function renderDetail(project) {
    const detail = project.detail;
    const badgeIcon = detail.badge.icon ? `<i class="${escapeHTML(detail.badge.icon)}"></i> ` : '';
    const metaIcon = detail.metaIcon ? `<i class="${escapeHTML(detail.metaIcon)}"></i> ` : '';
    const meta = detail.meta ? `<p class="project-detail-meta">${metaIcon}${escapeHTML(detail.meta)}</p>` : '';
    const panels = detail.panels.map((panel) => `<div class="project-detail-panel">
      <h3 class="detail-subtitle">${escapeHTML(panel.title)}</h3>
      <ul class="project-detail-list">${panel.items.map((item) => `<li><i class="fas fa-check"></i> ${escapeHTML(item)}</li>`).join('')}</ul>
    </div>`).join('');
    const actions = detail.actions.map((action) => `<a href="${escapeHTML(action.href)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline"><i class="${escapeHTML(action.icon)}"></i> ${escapeHTML(action.label)}</a>`).join('');

    return `<div class="project-split">
      <div class="project-split-media">${renderGallery(project)}<div class="project-media-caption">${escapeHTML(detail.caption)}</div></div>
      <div class="project-split-content">
        <a href="projects.html" class="btn btn-outline project-back"><i class="fas fa-arrow-left"></i> All Projects</a>
        <div class="detail-eyebrow"><span class="bento-badge ${escapeHTML(detail.badge.style)}">${badgeIcon}${escapeHTML(detail.badge.label)}</span><span class="detail-category">${escapeHTML(detail.category)}</span></div>
        <h1 class="project-detail-title">${escapeHTML(detail.title || project.title)}</h1>
        <p class="project-detail-lead">${escapeHTML(detail.description)}</p>
        ${meta}
        <div class="bento-tags detail-stack">${renderTags(detail.technologies)}</div>
        <h2 class="project-section-title">Inside the Build</h2>
        <div class="project-detail-grid">${panels}</div>
        <div class="project-detail-footer"><div class="detail-links">${actions}<a href="projects.html" class="btn btn-outline"><i class="fas fa-arrow-left"></i> Back to All Projects</a></div></div>
      </div>
    </div>`;
  }

  function renderRelated(currentId) {
    const cards = (window.PORTFOLIO_PROJECTS || [])
      .map((project, index) => renderProjectCard(project, { variant: 'related', index, currentId }))
      .join('');
    return `<section class="related-projects" aria-labelledby="related-projects-title">
      <h2 id="related-projects-title" class="section-title">Explore More Projects</h2>
      <div class="related-projects-grid">${cards}</div>
    </section>`;
  }

  return { renderGrid, renderDetail, renderRelated };
})();

document.querySelectorAll('[data-project-grid]').forEach((container) => {
  window.ProjectComponents.renderGrid(container, container.dataset.projectGrid || 'catalog');
});
