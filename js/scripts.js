/* scripts.js - lightweight UI population and interactivity (no external libs) */

document.addEventListener('DOMContentLoaded', () => {
  // helper to query
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  // Year in footer
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Sample Data (replace with live API) ---------- */
  const heroSlides = [
    { img: 'https://img1.hotstarext.com/image/upload/f_auto/sources/r1/cms/prod/4521/1763117614521-i', caption: 'Cricket: Season Highlights' },
    { img: 'https://www.hindustantimes.com/ht-img/img/2023/08/03/1600x900/PTI08-03-2023-000417A-0_1691079618634_1691079662157.jpg', caption: 'Hockey National Champs' },
    { img: 'https://ss-i.thgim.com/public/incoming/ro778j/article69642931.ece/alternates/LANDSCAPE_1200/Untitled%20design%201.png', caption: 'Kabaddi League: Top Raiders' }
  ];

  const news = [
    {title: 'India beat Australia in thrilling finish', excerpt: 'A late cameo changed the game...', img: 'https://icdn.guerillacricket.com/wp-content/uploads/2025/03/Blog-1.jpg'},
    {title: 'ISL: New coach for Mumbai City', excerpt: 'Tactical change expected this season', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwDVZRQVMKiXu9guU9pdhZ90e5rJEl3fpTVw&s'},
    {title: 'Badminton: Young shuttler from India breaks into top 20', excerpt: 'Impressive rise in rankings', img: 'https://images.firstpost.com/uploads/2024/08/AP24215616507029-1-2024-08-a81a2eeda630ae35d3b52f1548f8ffa6-1200x675.jpg?im=FitAndFill=(596,336)'}
  ];

  const athletes = [
    {name:'Mirabai Chanu', role:'Weightlifter', bio:'Olympic medalist & national icon', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp8TrgvAmMOc9UJBtUQaQ5Cem6MPkbJjsZSg&s', stats: { golds:2 }},
    {name:'Virat Kohli', role:'Cricketer', bio:'Batsman, leader, run machine', img:'https://www.livemint.com/lm-img/img/2025/09/03/600x338/RCB_vs_PBKS__1748956024423_1756879488643.jpg', stats: { runs: 25432 }}
  ];

  const scores = [
    { sport:'cricket', teams:'IND 🇮🇳 vs AUS 🇦🇺', score:'256/7 (48.3)', status:'Live - 39.3 overs'},
    { sport:'football', teams:'Bengaluru FC vs FC Goa', score:'1 - 2', status:'FT'},
    { sport:'kabaddi', teams:'UP Yoddhas vs Patna', score:'34 - 28', status:'Q3'}
  ];

  const tournaments = [
    {name:'Indian Premier League', short:'IPL', img:''},
    {name:'Pro Kabaddi League', short:'PKL', img:''},
    {name:'ISL', short:'ISL', img:''}
  ];

  const media = [
    {title:'Match Highlights: India vs Aus', type:'video'},
    {title:'Trainer tips: Strength for batting', type:'article'}
  ];

  /* ---------- Populate Hero Carousel ---------- */
  const heroCarousel = document.getElementById('heroCarousel');
  heroSlides.forEach((s, i) => {
    const slide = document.createElement('div');
    slide.className = 'slide' + (i===0 ? ' active' : '');
    slide.style.backgroundImage = `url('${s.img}')`;
    slide.innerHTML = `<div class="caption">${s.caption}</div>`;
    heroCarousel.appendChild(slide);
  });
  // rotate slides every 5s
  let slideIndex = 0;
  setInterval(() => {
    const slides = heroCarousel.querySelectorAll('.slide');
    slides.forEach((sl, idx) => sl.classList.toggle('active', idx === (slideIndex % slides.length)));
    slideIndex++;
  }, 5000);

  /* ---------- Populate News Grid ---------- */
  const newsGrid = $('#newsGrid');
  news.forEach(n => {
    const card = document.createElement('article');
    card.className = 'news-card';
    card.innerHTML = `
      <img src="${n.img}" alt="">
      <div class="card-body">
        <h3>${n.title}</h3>
        <p>${n.excerpt}</p>
      </div>
    `;
    newsGrid.appendChild(card);
  });

  /* ---------- Populate Athletes ---------- */
  const athleteList = $('#athleteList');
  athletes.forEach(a => {
    const el = document.createElement('div');
    el.className = 'athlete-card';
    el.innerHTML = `
      <img src="${a.img}" alt="${a.name}">
      <div class="athlete-meta">
        <h4>${a.name}</h4>
        <p>${a.role} • <span class="muted">${a.bio}</span></p>
        <div style="margin-top:8px">
          <button class="btn btn-ghost view-athlete" data-name="${a.name}">View Profile</button>
        </div>
      </div>
    `;
    athleteList.appendChild(el);
  });

  /* Modal for athlete profile */
  const modal = $('#athleteModal');
  const modalBody = $('#modalBody');
  const modalClose = $('#modalClose');
  modalClose.onclick = () => modal.setAttribute('aria-hidden', 'true');

  document.body.addEventListener('click', (e) => {
    const view = e.target.closest('.view-athlete');
    if (view) {
      const name = view.dataset.name;
      const data = athletes.find(x => x.name === name);
      if (data) {
        modalBody.innerHTML = `
          <div style="display:flex;gap:16px;align-items:center">
            <img src="${data.img}" alt="${data.name}" style="width:120px;height:120px;border-radius:12px;object-fit:cover">
            <div>
              <h2 style="margin:0">${data.name}</h2>
              <p style="margin:6px 0;color:var(--muted)">${data.role} • ${data.bio}</p>
              <p style="margin:6px 0;color:var(--muted)">Stats: ${JSON.stringify(data.stats)}</p>
              <div style="margin-top:8px"><button class="btn btn-primary">Follow</button></div>
            </div>
          </div>
        `;
        modal.setAttribute('aria-hidden', 'false');
      }
    }
  });

  /* ---------- Live Scores ---------- */
  const scoresGrid = $('#scoresGrid');
  function renderScores(filterSport = null){
    scoresGrid.innerHTML = '';
    scores
      .filter(s => !filterSport || s.sport === filterSport)
      .forEach(s => {
        const node = document.createElement('div');
        node.className = 'score-card';
        node.innerHTML = `
          <div class="teams">${s.teams}</div>
          <div class="meta">${s.score}</div>
          <div class="meta">${s.status}</div>
        `;
        scoresGrid.appendChild(node);
      });
  }
  renderScores();

  // chips filter
  $$('.chip').forEach(c => {
    c.addEventListener('click', () => {
      $$('.chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      const sport = c.dataset.sport;
      renderScores(sport);
    });
  });

  // simulate score updates every 7 seconds (mock)
  setInterval(() => {
    // increment a random cricket score to simulate update
    const i = Math.floor(Math.random()*scores.length);
    if(scores[i]){
      if(scores[i].sport === 'cricket'){
        // hacky update: append "(updated)"
        scores[i].status = 'Live - ' + (Math.floor(Math.random()*50)+1) + ' overs';
        scores[i].score = (Math.floor(Math.random()*350)+50) + '/' + Math.floor(Math.random()*10);
      }
      renderScores($$('.chip.active')[0]?.dataset.sport || null);
    }
  }, 7000);

  /* ---------- Tournaments & Media ---------- */
  const tournamentCards = $('#tournamentCards');
  tournaments.forEach(t => {
    const el = document.createElement('div');
    el.className = 'tournament';
    el.innerHTML = `<strong>${t.short}</strong><div style="margin-top:8px;color:var(--muted)">${t.name}</div>`;
    tournamentCards.appendChild(el);
  });

  const mediaGrid = $('#mediaGrid');
  media.forEach(m => {
    const el = document.createElement('div');
    el.className = 'news-card';
    el.innerHTML = `<div class="card-body"><h3>${m.title}</h3><p class="muted">${m.type}</p></div>`;
    mediaGrid.appendChild(el);
  });

  // quick sample stat updates
  setTimeout(() => { document.getElementById('stat1').textContent = '149'; }, 1200);
});

