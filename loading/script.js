import LiquidBackground from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.22/build/backgrounds/liquid1.min.js';

const app = LiquidBackground(document.getElementById('canvas'));
app.liquidPlane.material.color.set('#bb5f27');  
app.liquidPlane.material.metalness = 0.75;
app.liquidPlane.material.roughness = 0.25;
app.liquidPlane.uniforms.displacementScale.value = 5;
app.setRain(false);

// ---- Preloader sequence ----
setTimeout(() => {
  // Step 1: Hide bike animation
  document.getElementById('loop-container').style.display = 'none';

  // Step 2: Expand orange circle
  const expand = document.getElementById('expand-circle');
  expand.style.transform = 'translate(-50%, -50%) scale(30)';

  // Step 3: Reveal liquid background and text
  setTimeout(() => {
    document.body.style.backgroundColor = '#000';
    expand.style.display = 'none';
    const helloApp = document.getElementById('app');
    const helloText = document.getElementById('hello-text');
    helloApp.style.visibility = 'visible';
    helloText.style.opacity = '1';
  }, 1000);
}, 4000);
