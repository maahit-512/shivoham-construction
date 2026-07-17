// ---- Page routing ----
  const links = document.querySelectorAll('[data-link]');
  const pages = document.querySelectorAll('.page-view');
  const navAnchors = document.querySelectorAll('nav.main-nav a');

  function showPage(id){
    pages.forEach(p => p.classList.toggle('active', p.id === id));
    navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+id));
    document.getElementById('mobileNav').classList.remove('open');
    window.scrollTo({top:0, behavior:'instant'});
  }
  links.forEach(link=>{
    link.addEventListener('click', e=>{
      e.preventDefault();
      const id = link.getAttribute('href').replace('#','');
      history.pushState(null,'','#'+id);
      showPage(id);
    });
  });
  window.addEventListener('popstate', ()=>{
    const id = location.hash.replace('#','') || 'home';
    showPage(id);
  });
  const initId = location.hash.replace('#','') || 'home';
  showPage(initId);

  // ---- Mobile menu ----
  document.getElementById('burgerBtn').addEventListener('click', ()=>{
    document.getElementById('mobileNav').classList.toggle('open');
  });

  // ---- FAQ accordion ----
  document.querySelectorAll('.faq-item').forEach(item=>{
    item.querySelector('.faq-q').addEventListener('click', ()=>{
      item.classList.toggle('open');
    });
  });

  // ---- Listings filter ----
  document.querySelectorAll('.filter-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.listing-card').forEach(card=>{
        const cats = card.dataset.cat;
        card.style.display = (filter==='all' || cats.includes(filter)) ? '' : 'none';
      });
    });
  });

  // ---- Contact form ----
  function handleSubmit(e){
    e.preventDefault();
    document.getElementById('formStatus').style.display = 'block';
    e.target.reset();
    return false;
  }