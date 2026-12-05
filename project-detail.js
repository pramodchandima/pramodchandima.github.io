(() => {
const detailContent = document.getElementById('projectDetailContent');
const projects = window.PORTFOLIO_PROJECTS || [];
const requestedProject = new URLSearchParams(window.location.search).get('project');
const activeProject = projects.find((project) => project.id === requestedProject) || projects[0];

if (detailContent && activeProject) {
  detailContent.innerHTML = `${window.ProjectComponents.renderDetail(activeProject)}${window.ProjectComponents.renderRelated(activeProject.id)}`;
  document.title = `${activeProject.detail.title || activeProject.title} | Pramod Chandima`;

  const galleryButton = detailContent.querySelector('[data-project-gallery-toggle]');
  const galleryMain = detailContent.querySelector('.project-gallery-main');
  const galleryThumb = detailContent.querySelector('.project-gallery-thumb img');

  if (galleryButton && galleryMain && galleryThumb) {
    galleryButton.addEventListener('click', () => {
      const mainImage = { src: galleryMain.src, alt: galleryMain.alt };
      galleryMain.src = galleryThumb.src;
      galleryMain.alt = galleryThumb.alt;
      galleryThumb.src = mainImage.src;
      galleryThumb.alt = mainImage.alt;
    });
  }
} else if (detailContent) {
  detailContent.innerHTML = `<div class="project-split-content">
    <h1 class="project-detail-title">Project unavailable</h1>
    <p class="project-detail-lead">The requested project could not be found.</p>
    <div class="project-detail-footer"><a href="projects.html" class="btn btn-outline"><i class="fas fa-arrow-left"></i> Back to Projects</a></div>
  </div>`;
}
})();
