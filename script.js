(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');
  const contactLinks = document.getElementById('contactLinks');
  const contactNote = document.getElementById('contactNote');
  const resumeButton = document.getElementById('resumeButton');

  document.getElementById('year').textContent = new Date().getFullYear();

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !isOpen);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const links = [];
  if (config.email) links.push({ label: 'Email', value: config.email, href: `mailto:${config.email}` });
  if (config.linkedin) links.push({ label: 'LinkedIn', value: 'Connect professionally', href: config.linkedin });
  if (config.github) links.push({ label: 'GitHub', value: 'Explore my code', href: config.github });
  if (config.phone) links.push({ label: 'Phone', value: config.phone, href: `tel:${config.phone.replace(/\s+/g, '')}` });

  links.forEach(item => {
    const anchor = document.createElement('a');
    anchor.className = 'contact-link';
    anchor.href = item.href;
    anchor.target = item.href.startsWith('http') ? '_blank' : '_self';
    anchor.rel = item.href.startsWith('http') ? 'noopener noreferrer' : '';
    const label = document.createElement('span');
    label.className = 'contact-label';
    label.textContent = item.label;
    const value = document.createElement('strong');
    value.textContent = item.value;
    const arrow = document.createElement('span');
    arrow.className = 'contact-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    anchor.append(label, value, arrow);
    contactLinks.appendChild(anchor);
  });

  if (links.length) {
    contactNote.textContent = 'Thanks for visiting. I usually respond to professional enquiries as soon as I can.';
  }

  if (config.resumeUrl) {
    resumeButton.href = config.resumeUrl;
    resumeButton.textContent = 'View my resume ↗';
    resumeButton.target = '_blank';
    resumeButton.rel = 'noopener noreferrer';
  }

  const projectButtons = [
    ['surekh', 'SUREKH AI'],
    ['edgelitenet', 'EdgeLiteNet'],
    ['clipforge', 'ClipForge']
  ];
  document.querySelectorAll('.project-card').forEach((card, index) => {
    const [key, label] = projectButtons[index] || [];
    const url = key && config.projectLinks && config.projectLinks[key];
    if (!url) return;
    const side = card.querySelector('.project-side');
    if (!side) return;
    const anchor = document.createElement('a');
    anchor.className = 'project-repo-link';
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = 'View project ↗';
    anchor.setAttribute('aria-label', `View ${label} project`);
    side.appendChild(anchor);
  });
})();
