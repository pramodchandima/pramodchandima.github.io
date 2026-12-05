document.addEventListener('DOMContentLoaded', () => {
  const projectCarousel = document.querySelector('#projects .bento-grid-projects');

  if (projectCarousel && window.matchMedia('(pointer: fine)').matches) {
    const maxSpeed = 14;
    const minSpeed = 2;
    let targetSpeed = 0;
    let currentSpeed = 0;
    let scrollFrame = null;

    const edgeScroll = () => {
      const maxScroll = projectCarousel.scrollWidth - projectCarousel.clientWidth;

      currentSpeed += (targetSpeed - currentSpeed) * 0.18;

      if ((currentSpeed < 0 && projectCarousel.scrollLeft <= 0) || (currentSpeed > 0 && projectCarousel.scrollLeft >= maxScroll)) {
        currentSpeed = 0;
        targetSpeed = 0;
        scrollFrame = null;
        return;
      }

      if (!targetSpeed && Math.abs(currentSpeed) < 0.1) {
        currentSpeed = 0;
        scrollFrame = null;
        return;
      }

      projectCarousel.scrollLeft += currentSpeed;
      scrollFrame = requestAnimationFrame(edgeScroll);
    };

    const setTargetSpeed = speed => {
      targetSpeed = speed;

      if (!scrollFrame) {
        scrollFrame = requestAnimationFrame(edgeScroll);
      }
    };

    const speedFromDistance = (distance, zone) => {
      const ratio = Math.min(1, Math.max(0, distance / zone));
      return minSpeed + (maxSpeed - minSpeed) * Math.pow(ratio, 1.4);
    };

    document.addEventListener('mousemove', event => {
      const rect = projectCarousel.getBoundingClientRect();
      const edgeZone = window.innerWidth * 0.25;
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

      if (!isVisible) {
        setTargetSpeed(0);
        return;
      }

      if (event.clientX < edgeZone) {
        setTargetSpeed(-speedFromDistance(edgeZone - event.clientX, edgeZone));
      } else if (event.clientX > window.innerWidth - edgeZone) {
        setTargetSpeed(speedFromDistance(event.clientX - (window.innerWidth - edgeZone), edgeZone));
      } else {
        setTargetSpeed(0);
      }
    });

    document.addEventListener('mouseleave', () => setTargetSpeed(0));
    window.addEventListener('blur', () => setTargetSpeed(0));
  }

});
