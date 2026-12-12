const container = document.getElementById('projeto-detalhe');
const key = new URLSearchParams(window.location.search).get('project');
const index = PROJECTS.findIndex(p => p.key === key);
const project = PROJECTS[index];
const anterior = PROJECTS[index - 1];
const proximo = PROJECTS[index + 1];

document.getElementById('ano').textContent = new Date().getFullYear();

function urlDo(p) {
  return `project.html?project=${p.key}`;
}

if (!project) {
  container.innerHTML = `
    <div class="nao-encontrado">
      <h1>Projeto não encontrado</h1>
      <p>O projeto que você procura não existe ou foi removido.</p>
      <a href="index.html#projetos" class="btn btn-rosa">Ver todos os projetos</a>
    </div>
  `;
} else {
  document.title = `${project.title} | Josiel Santos`;

  const acoes = project.links.length
    ? project.links.map(link => `<a href="${link.url}" target="_blank" rel="noopener" class="btn btn-rosa">${link.label}</a>`).join('')
    : '<span class="projeto-aviso">Em breve online</span>';

  container.innerHTML = `
    <div class="projeto-topo">
      <h1>${project.title}</h1>
      <span class="projeto-contador">${index + 1}/${PROJECTS.length}</span>
    </div>
    <figure class="projeto-figura">
      ${project.status === 'soon' ? '<span class="ribbon">EM BREVE</span>' : ''}
      <img src="${project.image}" alt="Projeto ${project.title}">
    </figure>
    <p class="projeto-descricao">${project.desc}</p>
    <div class="projeto-acoes">
      ${acoes}
      <a href="index.html#projetos" class="btn btn-borda">Todos os projetos</a>
    </div>
    <nav class="projeto-navegacao" aria-label="Navegação entre projetos">
      ${anterior ? `<a href="${urlDo(anterior)}" class="seta"><i class="fa-solid fa-arrow-left"></i><span>${anterior.title}</span></a>` : ''}
      ${proximo ? `<a href="${urlDo(proximo)}" class="seta seta-proxima"><span>${proximo.title}</span><i class="fa-solid fa-arrow-right"></i></a>` : ''}
    </nav>
  `;

  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' && anterior) window.location.href = urlDo(anterior);
    if (e.key === 'ArrowRight' && proximo) window.location.href = urlDo(proximo);
    if (e.key === 'Escape') window.location.href = 'index.html#projetos';
  });
}
