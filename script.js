const DELIVERABLES = {
  change: {
    title: {
      fr: { exec: 'Conduite du changement & Adoption (PDCA)', sketch: 'Embarquer les humains — Planche narrative' },
      en: { exec: 'Change Management & Adoption (PDCA)', sketch: 'Bringing people on board — Sketchnote' }
    },
    sketchnote: {
      fr: 'assets/images/sketchnote-change-fr.webp',
      en: 'assets/images/sketchnote-change-en.webp'
    },
    svg: {
      fr: `<svg viewBox="0 0 460 250" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg"><defs><filter id="gp1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="460" height="250" rx="16" fill="#0f172a"/><circle cx="230" cy="125" r="78" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 6" opacity="0.2"/><path d="M 230 47 A 78 78 0 0 1 308 125" fill="none" stroke="#5ce1e6" stroke-width="3.4" filter="url(#gp1)"/><path d="M 308 125 A 78 78 0 0 1 230 203" fill="none" stroke="#4d88ff" stroke-width="3.4" filter="url(#gp1)"/><path d="M 230 203 A 78 78 0 0 1 152 125" fill="none" stroke="#f43f8e" stroke-width="3.4" filter="url(#gp1)"/><path d="M 152 125 A 78 78 0 0 1 230 47" fill="none" stroke="#facc15" stroke-width="3.4" filter="url(#gp1)"/><circle cx="230" cy="125" r="40" fill="#13223d" stroke="#32bcc7" stroke-width="1.5"/><text x="230" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">KAIZEN</text><text x="230" y="136" text-anchor="middle" font-size="9" fill="#5ce1e6">ADOPTION</text><rect x="160" y="12" width="140" height="30" rx="8" fill="#162a4a" stroke="#5ce1e6"/><text x="230" y="31" text-anchor="middle" font-size="11" fill="#e2e8f0">P · Cadrer le standard</text><rect x="318" y="110" width="130" height="30" rx="8" fill="#162a4a" stroke="#4d88ff"/><text x="383" y="129" text-anchor="middle" font-size="11" fill="#e2e8f0">D · Déployer</text><rect x="160" y="208" width="140" height="30" rx="8" fill="#162a4a" stroke="#f43f8e"/><text x="230" y="227" text-anchor="middle" font-size="11" fill="#e2e8f0">C · Mesurer l'usage</text><rect x="12" y="110" width="130" height="30" rx="8" fill="#162a4a" stroke="#facc15"/><text x="77" y="129" text-anchor="middle" font-size="11" fill="#e2e8f0">A · Ancrer &amp; ajuster</text></svg>`,
      en: `<svg viewBox="0 0 460 250" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg"><defs><filter id="gp2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="460" height="250" rx="16" fill="#0f172a"/><circle cx="230" cy="125" r="78" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 6" opacity="0.2"/><path d="M 230 47 A 78 78 0 0 1 308 125" fill="none" stroke="#5ce1e6" stroke-width="3.4" filter="url(#gp2)"/><path d="M 308 125 A 78 78 0 0 1 230 203" fill="none" stroke="#4d88ff" stroke-width="3.4" filter="url(#gp2)"/><path d="M 230 203 A 78 78 0 0 1 152 125" fill="none" stroke="#f43f8e" stroke-width="3.4" filter="url(#gp2)"/><path d="M 152 125 A 78 78 0 0 1 230 47" fill="none" stroke="#facc15" stroke-width="3.4" filter="url(#gp2)"/><circle cx="230" cy="125" r="40" fill="#13223d" stroke="#32bcc7" stroke-width="1.5"/><text x="230" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">KAIZEN</text><text x="230" y="136" text-anchor="middle" font-size="9" fill="#5ce1e6">ADOPTION</text><rect x="160" y="12" width="140" height="30" rx="8" fill="#162a4a" stroke="#5ce1e6"/><text x="230" y="31" text-anchor="middle" font-size="11" fill="#e2e8f0">P · Define standard</text><rect x="318" y="110" width="130" height="30" rx="8" fill="#162a4a" stroke="#4d88ff"/><text x="383" y="129" text-anchor="middle" font-size="11" fill="#e2e8f0">D · Deploy &amp; test</text><rect x="160" y="208" width="140" height="30" rx="8" fill="#162a4a" stroke="#f43f8e"/><text x="230" y="227" text-anchor="middle" font-size="11" fill="#e2e8f0">C · Measure usage</text><rect x="12" y="110" width="130" height="30" rx="8" fill="#162a4a" stroke="#facc15"/><text x="77" y="129" text-anchor="middle" font-size="11" fill="#e2e8f0">A · Standardize</text></svg>`
    }
  },
  mvp: {
    title: {
      fr: { exec: 'Lancer un MVP — Validation par la valeur', sketch: 'Lancer un MVP — Planche narrative' },
      en: { exec: 'Launching an MVP — Value Validation', sketch: 'Launching an MVP — Sketchnote' }
    },
    sketchnote: {
      fr: 'assets/images/sketchnote-mvp-fr.webp',
      en: 'assets/images/sketchnote-mvp-en.webp'
    },
    svg: {
      fr: `<svg viewBox="0 0 460 250" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg"><defs><filter id="gm1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="460" height="250" rx="16" fill="#0f172a"/><polygon points="230,52 365,192 95,192" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 6" opacity="0.2"/><path d="M 272 68 L 352 152" fill="none" stroke="#4d88ff" stroke-width="3.2" filter="url(#gm1)"/><path d="M 310 198 L 154 198" fill="none" stroke="#f43f8e" stroke-width="3.2" filter="url(#gm1)"/><path d="M 108 152 L 188 68" fill="none" stroke="#facc15" stroke-width="3.2" filter="url(#gm1)"/><circle cx="230" cy="144" r="36" fill="#13223d" stroke="#5ce1e6" stroke-width="1.5"/><text x="230" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">MVP</text><text x="230" y="155" text-anchor="middle" font-size="8.5" fill="#5ce1e6">LEAN</text><rect x="158" y="20" width="144" height="32" rx="8" fill="#162a4a" stroke="#4d88ff"/><text x="230" y="40" text-anchor="middle" font-size="11" fill="#e2e8f0">1. Build · Valeur cœur</text><rect x="304" y="168" width="140" height="32" rx="8" fill="#162a4a" stroke="#f43f8e"/><text x="374" y="188" text-anchor="middle" font-size="11" fill="#e2e8f0">2. Measure · Usage</text><rect x="16" y="168" width="140" height="32" rx="8" fill="#162a4a" stroke="#facc15"/><text x="86" y="188" text-anchor="middle" font-size="11" fill="#e2e8f0">3. Learn · Valider ROI</text></svg>`,
      en: `<svg viewBox="0 0 460 250" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg"><defs><filter id="gm2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="460" height="250" rx="16" fill="#0f172a"/><polygon points="230,52 365,192 95,192" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 6" opacity="0.2"/><path d="M 272 68 L 352 152" fill="none" stroke="#4d88ff" stroke-width="3.2" filter="url(#gm2)"/><path d="M 310 198 L 154 198" fill="none" stroke="#f43f8e" stroke-width="3.2" filter="url(#gm2)"/><path d="M 108 152 L 188 68" fill="none" stroke="#facc15" stroke-width="3.2" filter="url(#gm2)"/><circle cx="230" cy="144" r="36" fill="#13223d" stroke="#5ce1e6" stroke-width="1.5"/><text x="230" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">MVP</text><text x="230" y="155" text-anchor="middle" font-size="8.5" fill="#5ce1e6">LEAN</text><rect x="158" y="20" width="144" height="32" rx="8" fill="#162a4a" stroke="#4d88ff"/><text x="230" y="40" text-anchor="middle" font-size="11" fill="#e2e8f0">1. Build · Core value</text><rect x="304" y="168" width="140" height="32" rx="8" fill="#162a4a" stroke="#f43f8e"/><text x="374" y="188" text-anchor="middle" font-size="11" fill="#e2e8f0">2. Measure · Usage</text><rect x="16" y="168" width="140" height="32" rx="8" fill="#162a4a" stroke="#facc15"/><text x="86" y="188" text-anchor="middle" font-size="11" fill="#e2e8f0">3. Learn · Validate ROI</text></svg>`
    }
  },
  bloat: {
    title: {
      fr: { exec: 'Recadrer un projet bloat — Élimination des gaspillages (Muda)', sketch: 'Recadrer un projet bloat — Planche narrative' },
      en: { exec: 'Rescuing a bloated project — Waste Elimination (Muda)', sketch: 'Rescuing a bloated project — Sketchnote' }
    },
    sketchnote: {
      fr: 'assets/images/sketchnote-bloat-fr.webp',
      en: 'assets/images/sketchnote-bloat-en.webp'
    },
    svg: {
      fr: `<svg viewBox="0 0 460 250" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg"><defs><filter id="gb1" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="460" height="250" rx="16" fill="#0f172a"/><polygon points="36,52 178,94 178,156 36,198" fill="#13223d" stroke="#f43f8e" stroke-width="1.8" filter="url(#gb1)"/><polygon points="190,94 310,108 310,142 190,156" fill="#13223d" stroke="#5ce1e6" stroke-width="2" filter="url(#gb1)"/><line x1="316" y1="125" x2="362" y2="125" stroke="#facc15" stroke-width="3.5" filter="url(#gb1)"/><circle cx="402" cy="125" r="30" fill="#13223d" stroke="#facc15" stroke-width="2" filter="url(#gb1)"/><text x="402" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">VALEUR</text><text x="402" y="135" text-anchor="middle" font-size="8.5" fill="#facc15">FLUX</text><rect x="24" y="210" width="152" height="24" rx="6" fill="#162a4a" stroke="#f43f8e"/><text x="100" y="226" text-anchor="middle" font-size="10" fill="#e2e8f0">1. Gaspillage (Muda)</text><rect x="184" y="210" width="132" height="24" rx="6" fill="#162a4a" stroke="#5ce1e6"/><text x="250" y="226" text-anchor="middle" font-size="10" fill="#e2e8f0">2. Réduire le WIP</text><rect x="330" y="210" width="114" height="24" rx="6" fill="#162a4a" stroke="#facc15"/><text x="387" y="226" text-anchor="middle" font-size="10" fill="#e2e8f0">3. Flux tendu</text></svg>`,
      en: `<svg viewBox="0 0 460 250" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg"><defs><filter id="gb2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="460" height="250" rx="16" fill="#0f172a"/><polygon points="36,52 178,94 178,156 36,198" fill="#13223d" stroke="#f43f8e" stroke-width="1.8" filter="url(#gb2)"/><polygon points="190,94 310,108 310,142 190,156" fill="#13223d" stroke="#5ce1e6" stroke-width="2" filter="url(#gb2)"/><line x1="316" y1="125" x2="362" y2="125" stroke="#facc15" stroke-width="3.5" filter="url(#gb2)"/><circle cx="402" cy="125" r="30" fill="#13223d" stroke="#facc15" stroke-width="2" filter="url(#gb2)"/><text x="402" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">VALUE</text><text x="402" y="135" text-anchor="middle" font-size="8.5" fill="#facc15">FLOW</text><rect x="24" y="210" width="152" height="24" rx="6" fill="#162a4a" stroke="#f43f8e"/><text x="100" y="226" text-anchor="middle" font-size="10" fill="#e2e8f0">1. Cut waste (Muda)</text><rect x="184" y="210" width="132" height="24" rx="6" fill="#162a4a" stroke="#5ce1e6"/><text x="250" y="226" text-anchor="middle" font-size="10" fill="#e2e8f0">2. Limit WIP</text><rect x="330" y="210" width="114" height="24" rx="6" fill="#162a4a" stroke="#facc15"/><text x="387" y="226" text-anchor="middle" font-size="10" fill="#e2e8f0">3. Smooth flow</text></svg>`
    }
  }
};

let currentDeliverableKey = null;
const modal = document.getElementById('deliverable-modal');
const modalTitle = document.getElementById('modal-title');
const modalImg = document.getElementById('modal-sketchnote-img');
const modalSvgWrap = document.getElementById('modal-executive-wrap');

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-fr][data-en]').forEach(el => {
    el.textContent = el.dataset[lang];
  });
  const cvLink = document.getElementById('cv-download');
  if (cvLink) {
    cvLink.href = lang === 'en'
      ? 'assets/cv/CV_Nicolas_Herssens_EN.pdf'
      : 'assets/cv/CV_Nicolas_Herssens_FR.pdf';
  }
  if (currentDeliverableKey && modal.classList.contains('is-open')) {
    openDeliverable(currentDeliverableKey);
  }
}

document.getElementById('lang-toggle')?.addEventListener('click', () => {
  const next = document.documentElement.lang === 'en' ? 'fr' : 'en';
  applyLanguage(next);
});

document.getElementById('mode-toggle')?.addEventListener('click', () => {
  document.body.classList.toggle('mode-sketchnote');
  document.body.classList.toggle('mode-executive');
  if (currentDeliverableKey && modal.classList.contains('is-open')) {
    openDeliverable(currentDeliverableKey);
  }
});

function openDeliverable(key) {
  const item = DELIVERABLES[key];
  if (!item) return;
  currentDeliverableKey = key;
  const lang = document.documentElement.lang === 'en' ? 'en' : 'fr';
  const isSketch = document.body.classList.contains('mode-sketchnote');
  modalTitle.textContent = isSketch ? item.title[lang].sketch : item.title[lang].exec;
  modalImg.src = item.sketchnote[lang];
  modalImg.alt = item.title[lang].sketch;
  modalSvgWrap.innerHTML = item.svg[lang];
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeDeliverable() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.btn-deliverable').forEach(btn => {
  btn.addEventListener('click', () => openDeliverable(btn.dataset.defi));
});
document.getElementById('modal-close')?.addEventListener('click', closeDeliverable);
modal?.addEventListener('click', e => { if (e.target === modal) closeDeliverable(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDeliverable(); });

applyLanguage('fr');
