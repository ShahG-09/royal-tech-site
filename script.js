
const nav = document.getElementById('nav');
const burger = document.getElementById('hamburger');
if (burger){burger.addEventListener('click', ()=> nav.classList.toggle('open'));}
const form = document.getElementById('contactForm');
if (form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.email || !data.message){ alert('Please complete all fields.'); return; }
    alert('Thank you! We will get back to you shortly.');
    form.reset();
  });
}
