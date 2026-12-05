document.addEventListener('DOMContentLoaded', () => {
  const { reduceMotion, BG, PERF } = window.PCBackgroundEffects;

  // ------------------------------
  // 5. Three.js Background
  // ------------------------------
  const threeContainer = document.getElementById('threejs-canvas-container');
  if (threeContainer && typeof THREE !== 'undefined' && !reduceMotion) {
    let scene, camera, renderer, particles;
    const initThree = () => {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 20;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      threeContainer.appendChild(renderer.domElement);

      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(BG.particles * 3);
      for (let i = 0; i < BG.particles * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 40;
      }
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        size: 0.035,
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending
      });

      particles = new THREE.Points(geometry, material);
      scene.add(particles);
      renderer.render(scene, camera);
      window.requestAnimationFrame(animateThree);
    };

    let lastThreeFrame = 0;

    const animateThree = (timestamp = 0) => {
      window.requestAnimationFrame(animateThree);

      if (!PERF.canAnimate()) return;
      if (timestamp - lastThreeFrame < 1000 / 24) return;
      lastThreeFrame = timestamp;

      const time = Date.now() * 0.00005;
      particles.rotation.x = time * 0.25;
      particles.rotation.y = time * 0.2;
      renderer.render(scene, camera);
    };

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    initThree();
  }

  // ------------------------------
  // 6. p5.js Starfield
  // ------------------------------
  const p5Container = document.getElementById('p5js-canvas-container');
  if (p5Container && typeof p5 !== 'undefined' && !reduceMotion) {
    new p5((p) => {
      let stars = [];
      let drewStaticFrame = false;
      p.setup = () => {
        let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
        canvas.parent(p5Container);
        p.pixelDensity(1);
        p.frameRate(24);
        for (let i = 0; i < BG.stars; i++) stars.push(new Star(p));
      };
      p.draw = () => {
        if (!PERF.canAnimate()) {
          if (drewStaticFrame) return;
          drewStaticFrame = true;
        }
        p.clear();
        p.translate(p.width / 2, p.height / 2);
        let speed = p.map(p.mouseX || p.width / 2, 0, p.width, 0.1, 1.5);
        stars.forEach(s => { s.update(speed); s.show(); });
      };
      p.windowResized = () => p.resizeCanvas(p.windowWidth, p.windowHeight);

      class Star {
        constructor(p) { this.p = p; this.respawn(); }
        respawn() {
          this.x = this.p.random(-this.p.width, this.p.width);
          this.y = this.p.random(-this.p.height, this.p.height);
          this.z = this.p.random(this.p.width);
        }
        update(speed) {
          this.z -= speed * 5;
          if (this.z < 1) this.respawn();
        }
        show() {
          let sx = this.p.map(this.x / this.z, 0, 1, 0, this.p.width);
          let sy = this.p.map(this.y / this.z, 0, 1, 0, this.p.height);
          let r = this.p.map(this.z, 0, this.p.width, 5, 0);
          this.p.fill(150, 150, 200, 110);
          this.p.noStroke();
          if (r > 0) this.p.ellipse(sx, sy, r, r);
        }
      }
    });
  }

});
