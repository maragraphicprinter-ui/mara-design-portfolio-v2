/*
 * MARA DESIGN — js/gallery.js
 * Affiche les réalisations (data/gallery.json) et les promotions (data/promotions.json).
 * Pour ajouter ou retirer une réalisation, modifiez uniquement data/gallery.json : voir README.md.
 */
(() => {
  const esc = (x) =>
    String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* Lit un fichier de données. En cas d'erreur, le message explique quoi vérifier. */
  const load = async (url) => {
    let response;
    try {
      response = await fetch(url, { cache: 'no-cache' });
    } catch (e) {
      throw new Error(
        location.protocol === 'file:'
          ? 'Le site est ouvert directement depuis un fichier. Ouvrez-le avec « Go Live » (extension Live Server de VS Code) pour afficher les réalisations.'
          : 'Impossible de charger ' + url + '.',
      );
    }
    if (!response.ok) throw new Error('Fichier introuvable : ' + url + ' (erreur ' + response.status + ').');
    try {
      return await response.json();
    } catch (e) {
      throw new Error(
        'Le fichier ' + url + ' contient une erreur de saisie (virgule ou guillemet manquant). Détail : ' + e.message,
      );
    }
  };

  /* ================= RÉALISATIONS ================= */
  const grid = document.getElementById('rg');
  const filters = document.getElementById('cats');
  const lightbox = document.getElementById('lx');
  const bigImage = lightbox.querySelector('img');
  const bigVideo = lightbox.querySelector('video');

  const closeLightbox = () => {
    lightbox.classList.remove('o', 'v');
    bigVideo.pause();
    bigVideo.removeAttribute('src');
    bigVideo.load();
  };
  lightbox.onclick = (e) => {
    if (e.target !== bigVideo) closeLightbox();
  };
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  const showGallery = (data) => {
    const categories = data.categories || [];
    const works = data.realisations || [];
    const category = (id) => categories.find((c) => c.id === id) || {};
    const rank = (id) => {
      const i = categories.findIndex((c) => c.id === id);
      return i < 0 ? 99 : i;
    };

    grid.innerHTML = works
      .map((work, k) => {
        const c = category(work.categorie);
        const fit = work.cadrage || (work.video ? 'cover' : c.cadrage || 'contain');
        const alt = work.description || (c.etiquette || 'Réalisation') + ' — ' + work.titre;
        return (
          '<figure class="rt crop" data-k="' +
          k +
          '" data-fit="' +
          esc(fit) +
          '" data-cat="' +
          esc(work.categorie) +
          (work.video ? ' video' : '') +
          '">' +
          '<div class="im"><img src="' +
          esc(work.image) +
          '" alt="' +
          esc(alt) +
          '" loading="lazy" decoding="async">' +
          (work.video ? '<span class="pb" aria-hidden="true">▶</span>' : '') +
          '</div><figcaption><b>' +
          esc(work.titre) +
          '</b><span>' +
          esc(work.video ? 'Vidéo' : c.etiquette || work.categorie) +
          '</span></figcaption></figure>'
        );
      })
      .join('');

    /* Filtres : uniquement les catégories réellement utilisées, plus « Vidéos ». */
    const used = [...new Set(works.map((w) => w.categorie))].sort((a, b) => rank(a) - rank(b));
    if (works.some((w) => w.video)) used.push('video');
    filters.innerHTML =
      '<button class="on" data-f="all">Tous</button>' +
      used
        .map(
          (id) =>
            '<button data-f="' +
            esc(id) +
            '">' +
            esc(id === 'video' ? 'Vidéos' : category(id).filtre || id) +
            '</button>',
        )
        .join('');

    const buttons = filters.querySelectorAll('button');
    const tiles = grid.querySelectorAll('.rt');
    buttons.forEach(
      (b) =>
        (b.onclick = () => {
          buttons.forEach((x) => x.classList.toggle('on', x === b));
          tiles.forEach((t) => {
            t.hidden = !(b.dataset.f === 'all' || t.dataset.cat.split(' ').includes(b.dataset.f));
          });
        }),
    );

    tiles.forEach((tile, i) => {
      tile.style.setProperty('--i', i % 6);
      window.MARA.tilt(tile);
      const img = tile.querySelector('img');
      const work = works[+tile.dataset.k];
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      /* Une image absente ou mal nommée est signalée dans la console du navigateur. */
      img.onerror = () =>
        console.error('Image introuvable : ' + work.image + ' (vérifiez le nom, les majuscules et l’extension)');
      const open = () => {
        if (work.video) {
          bigVideo.src = work.video;
          bigVideo.poster = img.src;
          lightbox.classList.add('o', 'v');
          const p = bigVideo.play();
          if (p && p.catch) p.catch(() => {});
        } else {
          bigImage.src = img.src;
          bigImage.alt = img.alt;
          lightbox.classList.add('o');
        }
      };
      img.onclick = open;
      img.onkeydown = (e) => {
        if (e.key === 'Enter') open();
      };
    });
  };

  load('data/gallery.json')
    .then(showGallery)
    .catch((error) => {
      console.error(error);
      grid.innerHTML = '<p class="sub" role="alert">' + esc(error.message) + '</p>';
    });

  /* ================= PROMOTIONS ================= */
  const section = document.getElementById('promos');
  const promoGrid = document.getElementById('prg');
  const navLink = document.getElementById('navpromo');

  /* Date AAAA-MM-JJ → début ou fin de journée */
  const day = (value, end) => {
    const q = String(value || '')
      .split('-')
      .map(Number);
    if (q.length !== 3 || !q[0] || !q[1] || !q[2]) return null;
    return end ? new Date(q[0], q[1] - 1, q[2], 23, 59, 59, 999) : new Date(q[0], q[1] - 1, q[2]);
  };

  const showPromotions = (data) => {
    const now = new Date();
    const frDate = (d) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    /* Seules les promotions en cours s'affichent ; elles disparaissent seules après la date de fin. */
    const active = (data.promotions || [])
      .map((p) => ({ p, start: day(p.debut, false), end: day(p.fin, true) }))
      .filter((x) => x.end && (!x.start || x.start <= now) && now <= x.end)
      .sort((a, b) => a.end - b.end);
    if (!active.length) return;
    promoGrid.innerHTML = active
      .map(({ p, end }) => {
        const days = Math.ceil((end - now) / 864e5);
        const badge = days <= 1 ? 'Dernier jour !' : days <= 7 ? 'Plus que ' + days + ' jours' : 'Offre limitée';
        const message = 'Bonjour MARA DESIGN, je suis intéressé par la promotion : ' + p.titre + '.';
        return (
          '<article class="pr-card">' +
          (p.image
            ? '<img src="' + esc(p.image) + '" alt="' + esc(p.titre) + '" loading="lazy" decoding="async">'
            : '') +
          '<div class="pr-b"><span class="pr-t">' +
          esc(badge) +
          '</span><h3>' +
          esc(p.titre) +
          '</h3>' +
          (p.description ? '<p>' + esc(p.description) + '</p>' : '') +
          (p.offre ? '<p class="pr-o">' + esc(p.offre) + '</p>' : '') +
          '<p class="pr-d">Jusqu’au ' +
          frDate(end) +
          '</p>' +
          '<a class="btn bc" target="_blank" rel="noopener" href="' +
          esc(window.MARA.whatsapp(message)) +
          '">Profiter de l’offre sur WhatsApp</a></div></article>'
        );
      })
      .join('');
    promoGrid.querySelectorAll('.btn').forEach(window.MARA.magnetic);
    section.hidden = false;
    if (navLink) navLink.hidden = false;
  };

  load('data/promotions.json')
    .then(showPromotions)
    .catch((error) => console.error(error));
})();
