/*
 * MARA DESIGN — js/main.js
 * Menu, thème clair/sombre, animations, en-tête, fond, formulaire de devis.
 * La galerie et les promotions sont gérées dans js/gallery.js.
 */

/* Numéro WhatsApp de l'entreprise (sans + ni espaces). */
const WHATSAPP = '221784282776';

const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;

/* Outils partagés avec js/gallery.js */
window.MARA = {
  whatsapp: (text) => 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text),

  /* Bouton « magnétique » : il suit légèrement la souris (ordinateur uniquement). */
  magnetic(button) {
    if (reducedMotion || !finePointer) return;
    button.addEventListener('mousemove', (e) => {
      const r = button.getBoundingClientRect();
      button.style.translate =
        (e.clientX - r.left - r.width / 2) * 0.18 + 'px ' + (e.clientY - r.top - r.height / 2) * 0.3 + 'px';
    });
    button.addEventListener('mouseleave', () => {
      button.style.translate = '';
    });
  },

  /* Inclinaison d'une réalisation au survol (ordinateur uniquement). */
  tilt(tile) {
    if (reducedMotion || !finePointer) return;
    const media = tile.querySelector('.im');
    tile.addEventListener('mousemove', (e) => {
      const r = media.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      media.style.transform = 'perspective(700px) rotateY(' + x * 9 + 'deg) rotateX(' + -y * 9 + 'deg) scale(1.02)';
    });
    tile.addEventListener('mouseleave', () => {
      media.style.transform = '';
    });
  },
};

/* ---------- Menu mobile ---------- */
const menuButton = document.getElementById('mb');
const nav = document.getElementById('nv');
const closeMenu = () => {
  nav.classList.remove('o');
  menuButton.setAttribute('aria-expanded', false);
};
menuButton.onclick = () => {
  const open = nav.classList.toggle('o');
  menuButton.setAttribute('aria-expanded', open);
};
nav.querySelectorAll('a').forEach((a) => (a.onclick = closeMenu));

/* ---------- Apparition des sections au défilement ---------- */
const blocks = document.querySelectorAll('.rv');
try {
  /* rootMargin plutôt qu'un pourcentage du bloc : une galerie très longue apparaît toujours. */
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((x) => {
        if (x.isIntersecting) {
          x.target.classList.add('in');
          io.unobserve(x.target);
        }
      }),
    { rootMargin: '0px 0px -10% 0px' },
  );
  blocks.forEach((e) => io.observe(e));
} catch (e) {
  blocks.forEach((e) => e.classList.add('in'));
}
/* Décalage en cascade des éléments d'une même section */
blocks.forEach((w) =>
  w.querySelectorAll('.sv,.ag>div,.pg>div,.chip').forEach((e, i) => e.style.setProperty('--i', i % 6)),
);

/* ---------- En-tête qui se réduit en pastille ---------- */
const header = document.querySelector('header');
let pill = false;
const onScrollHeader = () => {
  const y = window.scrollY;
  if (!pill && y > 110) {
    pill = true;
    header.classList.add('pill');
    closeMenu();
  } else if (pill && y < 40) {
    pill = false;
    header.classList.remove('pill');
    nav.classList.remove('o');
  }
};
addEventListener('scroll', onScrollHeader, { passive: true });
onScrollHeader();

/* ---------- Barre de progression de lecture ---------- */
(() => {
  const bar = document.getElementById('spg');
  const root = document.documentElement;
  let ticking = false;
  addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = root.scrollHeight - innerHeight;
        bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
        ticking = false;
      });
    },
    { passive: true },
  );
})();

/* ---------- Thème : automatique, clair, sombre ---------- */
(() => {
  const button = document.getElementById('th');
  const root = document.documentElement;
  const modes = ['auto', 'light', 'dark'];
  const icons = { auto: '◐', light: '☀', dark: '☾' };
  const labels = {
    auto: 'Thème automatique (selon votre appareil)',
    light: 'Thème clair',
    dark: 'Thème sombre',
  };
  let mode = 'auto';
  try {
    mode = localStorage.getItem('mara-theme') || 'auto';
  } catch (e) {}
  if (!modes.includes(mode)) mode = 'auto';
  const apply = () => {
    if (mode === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', mode);
    button.textContent = icons[mode];
    button.setAttribute('aria-label', labels[mode] + '. Cliquer pour changer.');
    button.title = labels[mode];
  };
  apply();
  button.onclick = () => {
    mode = modes[(modes.indexOf(mode) + 1) % 3];
    try {
      localStorage.setItem('mara-theme', mode);
    } catch (e) {}
    apply();
  };
})();

/* ---------- Image de fond : léger déplacement au défilement ---------- */
(() => {
  if (reducedMotion) return;
  const bg = document.getElementById('bgp');
  let ticking = false;
  let on = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    bg.style.setProperty('--par', p.toFixed(3));
    if (!on && p > 0.52) {
      on = true;
      bg.classList.add('b');
    } else if (on && p < 0.46) {
      on = false;
      bg.classList.remove('b');
    }
    ticking = false;
  };
  update();
  addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  addEventListener('resize', update);
})();

/* ---------- Trame de points animée en haut de page ---------- */
(() => {
  const canvas = document.getElementById('ht');
  const hero = document.querySelector('.hero');
  const ctx = canvas.getContext('2d');
  let W = 0,
    H = 0,
    mx = 0,
    my = 0,
    tx = 0,
    ty = 0;
  let visible = true,
    raf = 0,
    frame = 0,
    color = '#011A4A';
  const t0 = performance.now();
  const themeColor = () => getComputedStyle(document.documentElement).getPropertyValue('--pr').trim() || '#011A4A';
  const size = () => {
    const r = hero.getBoundingClientRect();
    const d = Math.min(2, devicePixelRatio || 1);
    W = r.width;
    H = r.height;
    canvas.width = W * d;
    canvas.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  const draw = (now) => {
    const t = (now - t0) / 1000;
    const gap = W < 600 ? 22 : 28;
    ctx.clearRect(0, 0, W, H);
    if (!finePointer || reducedMotion) {
      tx = W * (0.62 + 0.3 * Math.sin(t * 0.5));
      ty = H * (0.5 + 0.35 * Math.cos(t * 0.37));
    }
    mx += (tx - mx) * 0.12;
    my += (ty - my) * 0.12;
    for (let y = gap / 2; y < H; y += gap)
      for (let x = gap / 2; x < W; x += gap) {
        const d = Math.hypot(x - mx, y - my);
        const n = Math.max(0, 1 - d / 190);
        const w = Math.sin((x + y) * 0.012 + t * 1.1) * 0.5 + 0.5;
        ctx.fillStyle = n > 0.3 ? '#02A6E3' : color;
        ctx.globalAlpha = Math.min(0.55, 0.1 + n * 0.3 + w * 0.05);
        ctx.beginPath();
        ctx.arc(x, y, 1 + w * 0.9 + n * n * 5.2, 0, 6.283);
        ctx.fill();
      }
    ctx.globalAlpha = 1;
  };
  /* L'animation s'arrête quand le haut de page n'est plus visible : rien ne tourne inutilement. */
  const loop = (now) => {
    if (!visible || document.hidden) {
      raf = 0;
      return;
    }
    if (++frame % 40 === 0) color = themeColor();
    draw(now);
    raf = requestAnimationFrame(loop);
  };
  const start = () => {
    if (!raf && !reducedMotion) raf = requestAnimationFrame(loop);
  };
  new IntersectionObserver((e) => {
    visible = e[0].isIntersecting;
    if (visible) start();
  }).observe(hero);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });
  addEventListener('resize', size);
  size();
  color = themeColor();
  tx = mx = W * 0.62;
  ty = my = H * 0.45;
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      const b = hero.getBoundingClientRect();
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
    }
  });
  hero.addEventListener('pointerleave', () => {
    if (finePointer) {
      tx = W * 0.62;
      ty = H * 0.45;
    }
  });
  if (reducedMotion) draw(performance.now());
  else start();
})();

/* ---------- Boutons magnétiques ---------- */
document.querySelectorAll('.btn').forEach(window.MARA.magnetic);

/* ---------- Curseur « repère de coupe » (ordinateur uniquement) ---------- */
(() => {
  if (reducedMotion || !finePointer) return;
  const el = document.getElementById('rm');
  let x = 0,
    y = 0,
    px = 0,
    py = 0,
    on = false;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX;
    y = e.clientY;
    if (!on) {
      on = true;
      px = x;
      py = y;
      el.classList.add('on');
    }
    el.classList.toggle('h', !!e.target.closest('a,button,select,input,textarea,.rt img'));
  });
  addEventListener('pointerdown', () => el.classList.add('d'));
  addEventListener('pointerup', () => el.classList.remove('d'));
  document.documentElement.addEventListener('mouseleave', () => {
    on = false;
    el.classList.remove('on');
  });
  const follow = () => {
    px += (x - px) * 0.2;
    py += (y - py) * 0.2;
    el.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)';
    requestAnimationFrame(follow);
  };
  follow();
})();

/* ---------- Formulaire de devis : prépare un message WhatsApp ---------- */
(() => {
  const form = document.getElementById('qf');
  const required = [
    ['nom', 'le nom'],
    ['tel', 'le téléphone'],
    ['ville', 'la ville ou région'],
    ['type', 'le type de prestation'],
    ['desc', 'la description'],
  ];
  form.onsubmit = (e) => {
    e.preventDefault();
    const f = form.elements;
    const message = document.getElementById('qe');
    const missing = required.filter((x) => !f[x[0]].value.trim());
    if (missing.length) {
      message.style.color = '';
      message.textContent = 'Merci de renseigner : ' + missing.map((x) => x[1]).join(', ') + '.';
      f[missing[0][0]].focus();
      return;
    }
    const text =
      'Bonjour MARA DESIGN, je souhaite un devis.' +
      '\nNom : ' +
      f.nom.value +
      '\nTéléphone : ' +
      f.tel.value +
      '\nVille/région : ' +
      f.ville.value +
      '\nPrestation : ' +
      f.type.value +
      '\nBesoin : ' +
      f.desc.value +
      (f.qte.value ? '\nQuantité : ' + f.qte.value : '') +
      (f.dim.value ? '\nDimensions/support : ' + f.dim.value : '');
    const url = window.MARA.whatsapp(text);
    message.style.color = '#0B6B3A';
    message.innerHTML =
      'Votre message est prêt dans WhatsApp : appuyez sur « Envoyer » pour transmettre votre demande. ' +
      '<a href="' +
      url +
      '" target="_blank" rel="noopener">Ouvrir WhatsApp</a>';
    window.open(url, '_blank');
  };
})();
