/* Common small utilities and hero particle background */

// set current year in footers
document.getElementById('year')?.innerText = new Date().getFullYear();
document.getElementById('year2')?.innerText = new Date().getFullYear();
document.getElementById('year3')?.innerText = new Date().getFullYear();

/* HERO PARTICLE CANVAS: lightweight animated particles */
(function heroParticles(){
  const canvas = document.getElementById('hero-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  const config = {
    count: 60,
    speed: 0.25,
    maxSize: 3.5,
    connectDist: 120
  };

  function resize(){ canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }
  window.addEventListener('resize', resize);
  resize();

  function initParticles(){
    particles = [];
    for(let i=0;i<config.count;i++){
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random()-0.5) * config.speed,
        vy: (Math.random()-0.5) * config.speed,
        r: Math.random() * config.maxSize + 0.6,
        hue: 170 + Math.random()*40
      });
    }
  }
  initParticles();

  function step(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // draw particles
    for(let p of particles){
      p.x += p.vx;
      p.y += p.vy;
      if(p.x < -10) p.x = canvas.width + 10;
      if(p.x > canvas.width + 10) p.x = -10;
      if(p.y < -10) p.y = canvas.height + 10;
      if(p.y > canvas.height + 10) p.y = -10;

      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue}, 80%, 65%, 0.95)`;
      ctx.globalAlpha = 0.08;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // lines
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const a = particles[i], b = particles[j];
        const dx = a.x-b.x, dy = a.y-b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if(dist < config.connectDist){
          ctx.beginPath();
          ctx.strokeStyle = `hsla(${(a.hue+b.hue)/2}, 80%, 60%, ${Math.max(0, 0.12 - dist/config.connectDist*0.12)})`;
          ctx.lineWidth = 1;
          ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(step);
  }

  step();

  // gently adjust particle count on big screens
  if(window.innerWidth < 600){
    particles.length = Math.min(particles.length, 28);
  }
})();

/* Simple contact form feedback (frontend only) */
function handleContactSubmit(e){
  e.preventDefault();
  const note = document.getElementById('contact-note');
  note.innerText = "Thanks — message captured locally. (To enable real sending, connect a backend or Formspree.)";
  note.style.color = 'var(--accent-2)';
  e.target.reset();
  setTimeout(()=> note.innerText = "", 6000);
}

/* small enhancement: smooth internal link scroll */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (ev)=>{
    const target = document.querySelector(a.getAttribute('href'));
    if(target){
      ev.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});
