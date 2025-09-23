// Manejo de formulario
function handleForm(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();

  if (!name || !email || !msg) {
    alert('Completa todos los campos.');
    return;
  }

  const subject = encodeURIComponent('Contacto desde web — ' + name);
  const body = encodeURIComponent(msg + '\n\nContacto: ' + name + ' - ' + email);
  window.location.href = 'mailto:yamilaterminiello@gmail.com?subject=' + subject + '&body=' + body;
}

// Animaciones reveal
document.addEventListener('DOMContentLoaded', () => {
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08 });
  els.forEach(el => io.observe(el));

  // animación de barras en habilidades
  const skills = document.querySelectorAll('.skill .fill');
  skills.forEach(skill => {
    const level = skill.style.getPropertyValue('--level') || '0%';
    setTimeout(() => {
      skill.style.width = level;
    }, 200);
  });
});
