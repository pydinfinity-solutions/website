(() => {
  const SERVICES = [
    { id: 'web', t: 'Website Development', img: 'p7', d: 'Fast, conversion-focused websites built in React, WordPress, Shopify and custom code for businesses across Chennai and Tamil Nadu.' },
    { id: 'seo', t: 'SEO & Local Search', img: 'p6', d: 'Rank higher on Google Search and Google Maps across Chennai and Tamil Nadu with technical, on-page and local SEO.' },
    { id: 'ads', t: 'Ads & Social Media', img: 'p3', d: 'Targeted Google Ads, Meta Ads and consistent social media management backed by GA4 conversion tracking.' },
    { id: 'auto', t: 'Workflow Automation', img: 'p4', d: 'Connect your website forms, CRM, WhatsApp Business and email follow-ups so zero leads slip through the cracks.' }
  ];
  const PROJECTS = [
    { n: 'CRISMA Healthcare', cat: 'web', tag: 'Healthcare · Digital Marketing', img: 'p9', r: 'Appointment-first website, +180% bookings' },
    { n: 'Innefu Labs', cat: 'web', tag: 'Cybersecurity · Web Platform', img: 'p6', r: 'Product platform, 3x faster page loads' },
    { n: 'Nila Organics Store', cat: 'seo', tag: 'D2C Retail · Shopify Ecommerce', img: 'p3', r: 'SEO-led Shopify store, +240% organic revenue' },
    { n: 'Vetri Industrial', cat: 'seo', tag: 'Manufacturing · React & SEO', img: 'p13', r: 'Catalogue with RFQ forms, 5x qualified enquiries' },
    { n: 'Aura Health App', cat: 'web', tag: 'HealthTech · Branding & UI/UX', img: 'p14', r: 'Brand identity and app design' },
    { n: 'Kovai Realty CRM', cat: 'auto', tag: 'Real Estate · Workflow Automation', img: 'p10', r: 'Lead-to-site-visit automation, 70% less manual follow-up' }
  ];
  const JOBS = [
    { t: 'Senior React Developer', m: ['Engineering', 'Chennai', 'Full-time', '3+ yrs'], d: 'Build fast, accessible client websites and web apps.' },
    { t: 'SEO & Content Strategist', m: ['Marketing', 'Chennai', 'Full-time', '2+ yrs'], d: 'Own organic growth plans for local and ecommerce clients.' },
    { t: 'UI/UX Designer', m: ['Design', 'Chennai / Hybrid', 'Full-time', '2+ yrs'], d: 'Design interfaces and brand systems that convert.' },
    { t: 'Automation Engineer (n8n / Zapier)', m: ['Engineering', 'Chennai', 'Full-time', '1+ yrs'], d: 'Wire up CRMs, WhatsApp Business and email workflows.' },
    { t: 'Digital Marketing Intern', m: ['Marketing', 'Chennai', 'Internship', 'Freshers'], d: 'Learn Google Ads, Meta Ads and GA4 on live campaigns.' }
  ];
  const img = (k, alt = '') => `<img src="assets/img/${k}.jpg" alt="${alt}" loading="lazy">`;
  const page = document.body.dataset.page || 'home';
  const nav = [['home', 'index.html', 'Home'], ['about', 'about.html', 'About us'], ['services', 'services.html', 'Services'], ['portfolio', 'portfolio.html', 'Portfolio'], ['careers', 'careers.html', 'Careers']];
  const WA = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7a11 11 0 01-4.7-4.1c-.4-.5-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.3c-.1.2-.3.3-.1.6a7.6 7.6 0 003.6 3.1c.3.1.5.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.900.9c.3.1.5.2.5.3.1.3.1.8-.1 1.4z"/></svg>';

  const logo = `<a class="logo" href="index.html" aria-label="Pydinfinity Solutions LLP"><span class="logo-mark"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M7 20V5h5a4 4 0 010 8H7" stroke="#0A1F44" stroke-width="2.4" stroke-linecap="round"/><path d="M13 20c3-2 5-4 7-4" stroke="#1558E8" stroke-width="2.4" stroke-linecap="round"/></svg></span><span>Pydinfinity Solutions LLP<small>Digital &amp; IT Solutions</small></span></a>`;
  const lg = logo.replace('stroke="#0A1F44"', 'stroke="#fff"');

  const topbar = `<div class="topbar"><div class="wrap"><div class="l"><span>📍 Mogappair West Main Road, Chennai 600037</span><a href="mailto:hello@pydsolution.com">✉ hello@pydsolution.com</a></div><div class="r"><a href="tel:+919840000000">☎ +91 98400 00000</a><span>Mon–Sat · 9:30 AM – 6:30 PM</span></div></div></div>`;
  const header = `${topbar}<header class="header"><div class="wrap nav">${lg}
    <ul class="menu" id="menu">${nav.map(([k, h, l]) => k === 'services'
      ? `<li class="has"><a class="nl ${page === k ? 'active' : ''}" href="${h}">${l} <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg></a><div class="drop">${SERVICES.map(s => `<a href="services.html#${s.id}">${s.t}</a>`).join('')}</div></li>`
      : `<li><a class="nl ${page === k ? 'active' : ''}" href="${h}">${l}</a></li>`).join('')}</ul>
    <div class="nav-cta"><button class="btn btn-outline btn-sm" data-login>Sign in</button><a class="btn btn-primary btn-sm" href="contact.html">Contact us</a><button class="burger" id="burger" aria-label="Menu"><span></span></button></div></div></header>`;

  const footer = `<footer class="footer"><div class="wrap"><div class="fgrid4">
    <div>${logo}<p>Websites, SEO, ads and automation, built by a Chennai team that measures success in leads and revenue.</p></div>
    <div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="portfolio.html">Portfolio</a></li><li><a href="careers.html">Careers</a></li><li><a href="contact.html">Contact</a></li></ul></div>
    <div><h4>Services</h4><ul>${SERVICES.map(s => `<li><a href="services.html#${s.id}">${s.t}</a></li>`).join('')}</ul></div>
    <div><h4>Newsletter</h4><p>Monthly growth tips. No spam.</p><form class="news" id="news"><input type="email" required placeholder="Your email" aria-label="Email"><button>Join</button></form><p id="newsok" style="margin-top:10px;display:none;color:#6EE7B7">Thanks, you're on the list!</p></div>
    </div><div class="fbottom"><span>© ${new Date().getFullYear()} Pydinfinity Solutions LLP. All rights reserved.</span><span>No. 42, Mogappair West Main Road, Chennai, Tamil Nadu 600037</span></div></div></footer>
    <a class="wa" href="https://wa.me/919840000000?text=Hi%20Pydinfinity%2C%20I%27d%20like%20to%20discuss%20a%20project" target="_blank" rel="noopener">${WA}<span>Chat on WhatsApp</span></a>
    <button class="totop" id="totop" aria-label="Back to top">↑</button>
    <div class="modal" id="login"><div class="mbox"><button class="mx" aria-label="Close">✕</button><h3>Client sign in</h3><p>Access your project dashboard and reports.</p>
    <form id="loginf"><div class="field"><label>Email</label><input type="email" required placeholder="you@company.com"></div><div class="field"><label>Password</label><input type="password" required placeholder="Password"></div><button class="btn btn-primary">Sign in</button><p id="loginmsg" style="margin-top:12px;font-size:.88rem"></p></form></div></div>`;
  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);

  const R = {
    services: el => el.innerHTML = SERVICES.map((s, i) => `<a class="svc rv d${i}" href="services.html#${s.id}">${img(s.img, s.t)}<div class="b"><h3>${s.t}</h3><p>${s.d}</p><span class="link">View details →</span></div></a>`).join(''),
    projects: el => { const n = +el.dataset.limit || 99; el.innerHTML = PROJECTS.slice(0, n).map(p => `<article class="proj rv" data-cat="${p.cat}">${img(p.img, p.n)}<div class="pinfo"><span class="tag">${p.tag}</span><h3>${p.n}</h3><span class="res">${p.r}</span></div></article>`).join(''); },
    jobs: el => el.innerHTML = JOBS.map(j => `<div class="job rv"><div><h3>${j.t}</h3><p>${j.d}</p><div class="meta">${j.m.map(x => `<span>${x}</span>`).join('')}</div></div><a class="btn btn-primary btn-sm" href="mailto:careers@pydsolution.com?subject=Application: ${encodeURIComponent(j.t)}">Apply now</a></div>`).join('')
  };
  document.querySelectorAll('[data-render]').forEach(el => R[el.dataset.render]?.(el));

  document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === c));
    document.querySelectorAll('.proj').forEach(p => p.style.display = (c.dataset.f === 'all' || p.dataset.cat === c.dataset.f) ? '' : 'none');
  }));

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; co.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, pre = el.dataset.pre || '', suf = el.dataset.suf || '', t0 = performance.now();
    (function tick(t) { const p = Math.min((t - t0) / 1500, 1); el.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick); })(t0);
  }), { threshold: .6 });
  document.querySelectorAll('[data-count]').forEach(el => co.observe(el));

  const menu = document.getElementById('menu'), burger = document.getElementById('burger');
  burger.onclick = () => { burger.classList.toggle('open'); menu.classList.toggle('open'); };
  document.querySelector('.has > a')?.addEventListener('click', e => { const li = e.currentTarget.parentNode; if (innerWidth <= 860 && !li.classList.contains('open')) { e.preventDefault(); li.classList.add('open'); } });
  const top = document.getElementById('totop');
  addEventListener('scroll', () => top.classList.toggle('show', scrollY > 600), { passive: true });
  top.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById('news').onsubmit = e => { e.preventDefault(); e.target.style.display = 'none'; document.getElementById('newsok').style.display = 'block'; };
  const modal = document.getElementById('login');
  document.querySelectorAll('[data-login]').forEach(b => b.onclick = () => modal.classList.add('open'));
  modal.onclick = e => { if (e.target === modal || e.target.classList.contains('mx')) modal.classList.remove('open'); };
  document.getElementById('loginf').onsubmit = e => { e.preventDefault(); document.getElementById('loginmsg').textContent = 'The client portal is coming soon. Please contact your project manager.'; };

  const form = document.getElementById('cform');
  if (form) form.onsubmit = e => {
    e.preventDefault(); let ok = true;
    form.querySelectorAll('[required]').forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.parentNode.classList.toggle('err', bad); if (bad) ok = false; });
    if (!ok) return;
    const d = Object.fromEntries(new FormData(form));
    document.getElementById('cok').style.display = 'block';
    location.href = `mailto:hello@pydsolution.com?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`Name: ${d.name}\nCompany: ${d.company || '-'}\nPhone: ${d.phone}\nEmail: ${d.email}\n\n${d.message}`)}`;
    form.reset();
  };
})();
