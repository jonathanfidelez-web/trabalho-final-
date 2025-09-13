const articlesData = [

  { id:1,
    title: 'Guia de trilha: como preparar sua moto para estradas difíceis',
    excerpt: 'Dicas de suspensão, pneus e proteção para encarar trilhas com segurança e desempenho.',
    image: 'WhatsApp Image 2025-09-13 at 00.15.35.jpeg',
    date: '2025-09-10',
    tag: 'Trilha'

  },
  {
    id:2,
    title: 'Suspensão off-road: ajustes',
    excerpt: 'Aprenda quais ajustes fazem diferença na pilotagem em terrenos irregulares.',
    image: 'WhatsApp Image 2025-09-13 at 00.30.51.jpeg',
    date: '2025-09-08',
    tag: 'Suspensão'
  },
  {
    id:3,
    title: 'Roteiro de trilhas: 7 locais imperdíveis no Brasil',
    excerpt: 'Seleção de trilhas com níveis variados para aventureiros e famílias.',
    image: 'WhatsApp Image 2025-09-13 at 00.15.54.jpeg',
    date: '2025-09-05',
    tag: 'Roteiro'
  },
  {
    id:4,
    title: 'Manutenção rápida',
    excerpt: 'Itens que você precisa checar no dia anterior à prova para evitar problemas.',
    image: 'Gemini_Generated_Image_q95r1nq95r1nq95r.png',
    date: '2025-09-03',
    tag: 'Manutenção'
  },
  {
    id:5,
    title: 'Como escolher pneus para trilha: aderência x durabilidade',
    excerpt: 'Comparativo para diferentes terrenos.',
    image: 'WhatsApp Image 2025-09-13 at 00.38.17.jpeg',
    date: '2025-08-28',
    tag: 'Trilha'
  },
  {
    id:6,
    title: 'Equipamento essencial para trilha',
    excerpt: 'Proteções e dicas para pilotar seguro.',
    image: 'WhatsApp Image 2025-09-13 at 00.23.37.jpeg',
    date: '2025-08-22',
    tag: 'Equipamento'
  }
];

let currentIndex = 0;
const PAGE_SIZE = 4;

function $(sel){return document.querySelector(sel)}
function $all(sel){return Array.from(document.querySelectorAll(sel))}

function renderFeatured(item){
  const featured = $('#featured');
  featured.innerHTML = `
    <a href="${item.link}" target="_blank">
      <img src="${item.image}" alt="${item.title}">
    </a>
    <div class="meta">
      <div class="kicker">Destaque</div>
      <h2><a href="${item.link}" target="_blank">${item.title}</a></h2>
      <p>${item.excerpt}</p>
    </div>
  `;
}

function renderArticles(slice){
  const container = $('#articles');
  slice.forEach(a=>{
    const el = document.createElement('article');
    el.className='card-article';
    el.innerHTML = `
      <img src="${a.image}" alt="${a.title}">
      <div class="info">
        <h4><a href="${a.link}" target="_blank">${a.title}</a></h4>
        <p>${a.excerpt}</p>
        <small>${a.date} • ${a.tag}</small>
      </div>
    `;
    container.appendChild(el);
  })
}

function renderLatest(){
  const list = $('#latestList');
  list.innerHTML='';
  const latest = articlesData.slice(0,5);
  latest.forEach(a=>{
    const li = document.createElement('li');
    li.innerHTML = `<a href="#">${a.title}</a>`;
    list.appendChild(li);
  })
}

function loadMore(){
  const next = articlesData.slice(currentIndex, currentIndex + PAGE_SIZE);
  renderArticles(next);
  currentIndex += next.length;
  if(currentIndex >= articlesData.length){
    $('#loadMore').style.display='none';
  }
}

function init(){
  renderFeatured(articlesData[0]);
  renderLatest();
  loadMore();

  $('#searchInput').addEventListener('input', (e)=>{
    const q = e.target.value.toLowerCase();
    $('#articles').innerHTML='';
    $('#loadMore').style.display='none';
    const filtered = articlesData.filter(a=> a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q));
    if(filtered.length===0){
      $('#articles').innerHTML = '<p>Sem resultados.</p>';
      return;
    }
    renderArticles(filtered);
  });

  $all('.tag').forEach(t=>t.addEventListener('click', (e)=>{
    const tag = e.target.textContent.toLowerCase();
    $('#articles').innerHTML='';
    $('#loadMore').style.display='none';
    const filtered = articlesData.filter(a=> a.tag.toLowerCase() === tag);
    if(filtered.length===0){ $('#articles').innerHTML='<p>Sem artigos nessa tag.</p>'; return }
    renderArticles(filtered);
  }));

  $('#loadMore').addEventListener('click', loadMore);
  document.getElementById('year').textContent = new Date().getFullYear();
}

if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();