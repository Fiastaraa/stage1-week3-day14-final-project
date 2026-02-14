// Theme toggle with persistence
(function(){
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('theme');
  if(stored){ root.setAttribute('data-theme', stored); }
  function updateIcon(){
    const icon = toggle.querySelector('i');
    if(root.getAttribute('data-theme') === 'light') icon.className = 'fa-regular fa-sun';
    else icon.className = 'fa-regular fa-moon';
  }
  if(toggle){
    toggle.addEventListener('click', ()=>{
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateIcon();
    });
  }
  updateIcon();
})();

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href === '#' || href === '') return;
    const target = document.querySelector(href);
    if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
  });
});

// Intersection Observer reveal
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add('in-view');
  });
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Keyboard accessibility: allow theme toggle via keyboard
document.getElementById('theme-toggle')?.addEventListener('keyup', (e)=>{ if(e.key === 'Enter') e.target.click(); });
