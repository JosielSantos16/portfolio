const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('nav-list');
const navLinks = document.querySelectorAll('.nav-link');

function setMenu(open) {
  navList.classList.toggle('open', open);
  hamburger.classList.toggle('active', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

hamburger.addEventListener('click', () => setMenu(!navList.classList.contains('open')));

navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));

document.addEventListener('click', e => {
  if (navList.classList.contains('open') && !navList.contains(e.target) && !hamburger.contains(e.target)) {
    setMenu(false);
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navList.classList.contains('open')) {
    setMenu(false);
    hamburger.focus();
  }
});

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

const grid = document.getElementById('projetos-grid');

grid.innerHTML = PROJECTS.map(project => {
  const online = project.links[0];
  return `
    <article class="projeto-card reveal">
      <a href="project.html?project=${project.key}" class="projeto-imagem" aria-label="Ver detalhes de ${project.title}">
        ${project.status === 'soon' ? '<span class="ribbon">EM BREVE</span>' : ''}
        <img src="${project.image}" alt="Projeto ${project.title}" loading="lazy">
      </a>
      <div class="projeto-textos">
        <span class="projeto-tag">${project.tag}</span>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
        <div class="projeto-links">
          <a href="project.html?project=${project.key}" class="ver-projeto">Ver Projeto →</a>
          ${online ? `<a href="${online.url}" target="_blank" rel="noopener" class="link-online">Ver Online <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
        </div>
      </div>
    </article>
  `;
}).join('');

const filtros = document.querySelectorAll('.filtro');
const skills = document.querySelectorAll('.skill-item');

filtros.forEach(botao => {
  botao.addEventListener('click', () => {
    const filtro = botao.dataset.filtro;
    filtros.forEach(b => {
      b.classList.toggle('ativo', b === botao);
      b.setAttribute('aria-selected', String(b === botao));
    });
    skills.forEach(skill => {
      skill.classList.toggle('oculta', filtro !== 'todos' && skill.dataset.tipo !== filtro);
    });
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const form = document.getElementById('formulario');
const formErro = document.getElementById('form-erro');

form.addEventListener('submit', e => {
  e.preventDefault();
  const nome = form.nome.value.trim();
  const mensagem = form.mensagem.value.trim();

  if (!nome || !mensagem) {
    formErro.textContent = 'Preencha seu nome e a mensagem antes de enviar.';
    (nome ? form.mensagem : form.nome).focus();
    return;
  }

  formErro.textContent = '';
  const texto = encodeURIComponent(`Olá! Me chamo ${nome}. ${mensagem}`);
  window.open(`https://wa.me/5593992457354?text=${texto}`, '_blank', 'noopener');
  form.reset();
});

document.getElementById('ano').textContent = new Date().getFullYear();
