// helpers
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// remove preloader if any (we didn't add one here)
window.addEventListener('load', ()=>{ document.body.style.visibility = 'visible'; });

// set year
document.getElementById('year').textContent = new Date().getFullYear();

// NAV toggle (mobile)
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));

// TYPING effect
const typingTarget = document.getElementById('typing');
const phrases = ["Award-winning chefs.", "Seasonal & local ingredients.", "Fine dine experience.", "Private events available."];
let t_i = 0, t_j = 0, t_forward = true;
function typeLoop(){
  const full = phrases[t_i];
  if(t_forward){
    t_j++;
    typingTarget.textContent = full.slice(0,t_j);
    if(t_j===full.length){ t_forward=false; setTimeout(typeLoop,1200); return; }
  } else {
    t_j--;
    typingTarget.textContent = full.slice(0,t_j);
    if(t_j===0){ t_forward=true; t_i=(t_i+1)%phrases.length; }
  }
  setTimeout(typeLoop, t_forward?70:30);
}
typeLoop();

// initialize Swiper slider (hero)
document.addEventListener('DOMContentLoaded', () => {
  const swiper = new Swiper('.mySwiper', {
    loop: true,
    autoplay: { delay: 3800, disableOnInteraction: false },
    speed: 900,
    effect: 'slide',
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  });
});

// PARALLAX on hero-right (mouse move)
const heroParallax = document.getElementById('heroParallax');
if(heroParallax){
  heroParallax.addEventListener('mousemove', (e) => {
    const rect = heroParallax.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroParallax.style.transform = `rotateY(${x * 3.5}deg) rotateX(${ -y * 3.5}deg) translateZ(0)`;
  });
  heroParallax.addEventListener('mouseleave', ()=> heroParallax.style.transform = '');
}

// MENU DATA
const menuData = [
  { name:"Paneer Tikka", cat:"veg", price:"₹260", img:"https://images.unsplash.com/photo-1626200934921-23aeb5d5e5f5?w=900", desc:"Smoky paneer cubes with spices." },
  { name:"Veg Biryani", cat:"veg", price:"₹220", img:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=900", desc:"Aromatic basmati with vegetables." },
  { name:"Butter Chicken", cat:"non-veg", price:"₹320", img:"https://images.unsplash.com/photo-1603899122673-7a3aafc0d7ec?w=900", desc:"Classic creamy tomato gravy." },
  { name:"Grilled Fish", cat:"non-veg", price:"₹380", img:"https://images.unsplash.com/photo-1606756790138-238bc105b9e6?w=900", desc:"Citrus marinated fish, charred." },
  { name:"Chocolate Lava", cat:"dessert", price:"₹160", img:"https://images.unsplash.com/photo-1542827636-0b6b9f6f6d0b?w=900", desc:"Warm, gooey chocolate cake." },
  { name:"Gulab Jamun", cat:"dessert", price:"₹120", img:"https://images.unsplash.com/photo-1617191512255-1b2ab17b0a6d?w=900", desc:"Classic syrupy delight." }
];

// render menu with 3D tilt
const menuGrid = document.getElementById('menuGrid');
function renderMenu(list){
  menuGrid.innerHTML = "";
  list.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card tilt';
    card.innerHTML = `
      <div class="media" style="background-image:url('${item.img}')"></div>
      <div class="content">
        <h3>${item.name} <span style="color:var(--accent)">${item.price}</span></h3>
        <p>${item.desc}</p>
        <div style="display:flex;gap:8px;margin-top:10px;align-items:center">
          <div class="tag">${item.cat.toUpperCase()}</div>
          <button class="btn ghost order" data-name="${item.name}">Order</button>
        </div>
      </div>
    `;
    // click media to open modal
    card.querySelector('.media').addEventListener('click', ()=> openModal(item.img, item.name));
    menuGrid.appendChild(card);
  });

  // activate vanilla-tilt for all tilt elements (re-init)
  VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 12,
    speed: 600,
    glare: true,
    "max-glare": 0.18,
    scale: 1.02
  });
}
renderMenu(menuData);

// filters
const filters = document.querySelectorAll('.filter');
filters.forEach(btn => btn.addEventListener('click', (e) => {
  filters.forEach(b=>b.classList.remove('active'));
  e.currentTarget.classList.add('active');
  const cat = e.currentTarget.dataset.cat;
  if(cat==='all') renderMenu(menuData);
  else renderMenu(menuData.filter(x=>x.cat===cat));
}));

// gallery
const galleryGrid = document.getElementById('galleryGrid');
const galleryImages = [
  "https://images.unsplash.com/photo-1544025162-d76694265947?w=900",
  "https://images.unsplash.com/photo-1541542684-3a2b4c9f46a2?w=900",
  "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=900",
  "https://images.unsplash.com/photo-1481931715705-36f6f9bb5d8f?w=900",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900",
  "https://images.unsplash.com/photo-1543353071-087092ec393f?w=900"
];
galleryImages.forEach((src,i) => {
  const d = document.createElement('div');
  d.className = 'gallery-item';
  d.style.backgroundImage = `url('${src}')`;
  d.setAttribute('data-src', src);
  d.addEventListener('click', ()=> openModal(src, `Gallery Image ${i+1}`));
  galleryGrid.appendChild(d);
});

// IMAGE MODAL
const imgModal = document.getElementById('imgModal');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.getElementById('modalClose');
function openModal(src, caption){
  modalImg.src = src;
  modalCaption.textContent = caption || '';
  imgModal.classList.add('active');
  imgModal.setAttribute('aria-hidden','false');
}
modalClose.addEventListener('click', closeModal);
imgModal.addEventListener('click', (e)=> { if(e.target===imgModal) closeModal(); });
function closeModal(){ imgModal.classList.remove('active'); imgModal.setAttribute('aria-hidden','true'); modalImg.src=''; }

// CONTACT FORM
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  if(!name || !email || !msg){ formStatus.textContent = 'Please fill required fields.'; formStatus.style.color='crimson'; return; }

  formStatus.textContent = 'Sending...';
  formStatus.style.color = 'var(--muted)';
  setTimeout(()=> {
    formStatus.textContent = 'Thanks! We will contact you soon.';
    formStatus.style.color = 'green';
    contactForm.reset();
  }, 1100);
});
document.getElementById('clearBtn').addEventListener('click', ()=> contactForm.reset());

// ORDER buttons open modal prefill
document.addEventListener('click', (e) => {
  if(e.target.classList.contains('order')){
    const name = e.target.dataset.name;
    openModal('https://images.unsplash.com/photo-1551218808-94e220e084d2?w=900', `Order: ${name}`);
  }
});

// GSAP Scroll reveal
gsap.registerPlugin(ScrollTrigger);
document.querySelectorAll('.card, .section-title, .about-card, .gallery-item, .hero-left, .hero-right')
.forEach((el) => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: "top 85%" },
    y: 30, opacity: 0, duration: .9, ease:"power3.out", stagger:.05
  });
});

// small polish: hide nav on scroll down, show on up
let lastScroll = 0;
const navEl = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if(y > lastScroll && y > 120) navEl.style.transform = 'translateY(-90px)';
  else navEl.style.transform = 'translateY(0)';
  lastScroll = y;
});
