document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------
  // 7. Disable Image Context Menu & Drag
  // ------------------------------
  document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG' || e.target.classList.contains('profile-image-overlay')) {
      e.preventDefault();
    }
  });

  document.addEventListener('dragstart', (e) => {
    if (e.target.tagName === 'IMG') {
      e.preventDefault();
    }
  });

});
