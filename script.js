const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let nodes = [];

for (let i = 0; i < 70; i++) {
  nodes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.7,
    vy: (Math.random() - 0.5) * 0.7
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  nodes.forEach(n => {
    n.x += n.vx;
    n.y += n.vy;

    if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
    if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

    ctx.beginPath();
    ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = "#00f5ff";
    ctx.fill();

    nodes.forEach(m => {
      let dist = Math.hypot(n.x - m.x, n.y - m.y);
      if (dist < 120) {
        ctx.strokeStyle = "rgba(0,245,255,0.15)";
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();
      }
    });
  });

  requestAnimationFrame(animate);
}

animate();

// // Custom Cursor
// const cursor = document.querySelector('.cursor');

// document.addEventListener('mousemove', (e) => {
//   cursor.style.left = e.clientX + 'px';
//   cursor.style.top = e.clientY + 'px';
// });

// Advanced Smooth Cursor with Lerp
const cursor = document.querySelector('.cursor');
let mouseX = 0, mouseY = 0; // Actual mouse position
let cursorX = 0, cursorY = 0; // Smoothed cursor position

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Cursor Trail Particles
const trailCanvas = document.getElementById('cursorTrail');
const tctx = trailCanvas.getContext('2d');
trailCanvas.width = window.innerWidth;
trailCanvas.height = window.innerHeight;

let trailParticles = [];

function animateCursor() {
    // 1. Smoothly interpolate cursor position (0.1 creates a lag/smooth effect)
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';

    // 2. Generate particles from the smoothed position
    if (Math.abs(mouseX - cursorX) > 0.1) {
        trailParticles.push({
            x: cursorX, 
            y: cursorY, 
            alpha: 1, 
            size: Math.random() * 4 + 2 
        });
    }

    // 3. Draw Trail
    tctx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
    for (let i = 0; i < trailParticles.length; i++) {
        let p = trailParticles[i];
        tctx.fillStyle = `rgba(0, 245, 255, ${p.alpha})`;
        tctx.beginPath();
        tctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        tctx.fill();
        
        p.alpha -= 0.03; // Fade out speed
        p.size *= 0.96;  // Shrink over time
    }
    trailParticles = trailParticles.filter(p => p.alpha > 0);

    requestAnimationFrame(animateCursor);
}
animateCursor();

// Scroll Reveal
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      sec.classList.add('show');
    }
  });
});

const btn = document.getElementById("viewBtn");
const box = document.getElementById("projectsBox");

btn.addEventListener("click", () => {
  if (box.style.display === "none") {
    box.style.display = "block";
    btn.innerText = "Hide Projects";
  } else {
    box.style.display = "none";
    btn.innerText = "View Projects";
  }
});



function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

// ACTIVE LINK ON SCROLL
const section = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});
