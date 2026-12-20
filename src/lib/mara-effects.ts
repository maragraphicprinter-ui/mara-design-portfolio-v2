/*
 * MARA DESIGN — animations et effets de la page d’accueil, repris de la maquette :
 * apparition au défilement, en-tête compact, fond en parallaxe, trame de points du haut de page,
 * boutons magnétiques, inclinaison des réalisations et repère de coupe qui suit la souris.
 * Les styles associés sont dans src/styles/mara.css.
 */
type Cleanup = () => void;

export function startMaraEffects(options: { onPill: (pill: boolean) => void }): Cleanup {
  const cleanups: Cleanup[] = [];
  const listen = <T extends EventTarget>(
    target: T,
    type: string,
    handler: (event: never) => void,
    opts?: AddEventListenerOptions,
  ) => {
    target.addEventListener(type, handler as EventListener, opts);
    cleanups.push(() => target.removeEventListener(type, handler as EventListener, opts));
  };
  const media = (query: string) =>
    typeof matchMedia === "function" ? matchMedia(query).matches : false;
  const reduced = media("(prefers-reduced-motion:reduce)");
  const fine = media("(hover:hover) and (pointer:fine)");

  cleanups.push(revealOnScroll());
  cleanups.push(pillHeader(options.onPill, listen));
  if (!reduced) backgroundParallax(listen);
  cleanups.push(heroDots(reduced, fine, listen));
  if (!reduced && fine) {
    magneticButtons(listen);
    tiltWorks(listen);
    cleanups.push(cropMarkCursor(listen));
  }
  return () => cleanups.forEach((cleanup) => cleanup());
}

type Listen = <T extends EventTarget>(
  target: T,
  type: string,
  handler: (event: never) => void,
  opts?: AddEventListenerOptions,
) => void;

/** Les blocs .rv apparaissent en douceur quand ils entrent dans l’écran. */
function revealOnScroll(): Cleanup {
  const blocks = document.querySelectorAll(".rv");
  if (typeof IntersectionObserver !== "function") {
    blocks.forEach((block) => block.classList.add("in"));
    return () => {};
  }
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      }),
    { rootMargin: "0px 0px -10% 0px" },
  );
  blocks.forEach((block) => observer.observe(block));
  return () => observer.disconnect();
}

/** L’en-tête se réduit en pastille après 110 px de défilement et revient sous 40 px. */
function pillHeader(onPill: (pill: boolean) => void, listen: Listen): Cleanup {
  let pill = false;
  const update = () => {
    const y = window.scrollY;
    if (!pill && y > 110) {
      pill = true;
      onPill(true);
    } else if (pill && y < 40) {
      pill = false;
      onPill(false);
    }
  };
  listen(window, "scroll", update, { passive: true });
  update();
  return () => {};
}

/** Le motif de fond glisse légèrement selon la progression dans la page. */
function backgroundParallax(listen: Listen) {
  const background = document.getElementById("bgp");
  if (!background) return;
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    background.style.setProperty("--par", progress.toFixed(3));
    ticking = false;
  };
  update();
  listen(
    window,
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  listen(window, "resize", update);
}

/** Trame de points d’impression du haut de page : elle ondule et grossit près de la souris. */
function heroDots(reduced: boolean, fine: boolean, listen: Listen): Cleanup {
  const canvas = document.getElementById("ht");
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!(canvas instanceof HTMLCanvasElement) || !hero) return () => {};
  let context: CanvasRenderingContext2D | null = null;
  try {
    context = canvas.getContext("2d");
  } catch {
    context = null;
  }
  if (!context) return () => {};
  const cx = context;
  let W = 0;
  let H = 0;
  let mx = 0;
  let my = 0;
  let tx = 0;
  let ty = 0;
  let visible = true;
  let raf = 0;
  let frame = 0;
  let color = "#011A4A";
  let stopped = false;
  const t0 = performance.now();
  const readColor = () =>
    getComputedStyle(document.documentElement).getPropertyValue("--pr").trim() || "#011A4A";
  const size = () => {
    const rect = hero.getBoundingClientRect();
    const ratio = Math.min(2, devicePixelRatio || 1);
    W = rect.width;
    H = rect.height;
    canvas.width = W * ratio;
    canvas.height = H * ratio;
    cx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  const draw = (now: number) => {
    const t = (now - t0) / 1000;
    const gap = W < 600 ? 22 : 28;
    cx.clearRect(0, 0, W, H);
    if (!fine || reduced) {
      tx = W * (0.62 + 0.3 * Math.sin(t * 0.5));
      ty = H * (0.5 + 0.35 * Math.cos(t * 0.37));
    }
    mx += (tx - mx) * 0.12;
    my += (ty - my) * 0.12;
    for (let y = gap / 2; y < H; y += gap)
      for (let x = gap / 2; x < W; x += gap) {
        const distance = Math.hypot(x - mx, y - my);
        const near = Math.max(0, 1 - distance / 190);
        const wave = Math.sin((x + y) * 0.012 + t * 1.1) * 0.5 + 0.5;
        cx.fillStyle = near > 0.3 ? "#02A6E3" : color;
        cx.globalAlpha = Math.min(0.55, 0.1 + near * 0.3 + wave * 0.05);
        cx.beginPath();
        cx.arc(x, y, 1 + wave * 0.9 + near * near * 5.2, 0, 6.283);
        cx.fill();
      }
    cx.globalAlpha = 1;
  };
  const loop = (now: number) => {
    if (stopped || !visible || document.hidden) {
      raf = 0;
      return;
    }
    if (++frame % 40 === 0) color = readColor();
    draw(now);
    raf = requestAnimationFrame(loop);
  };
  const start = () => {
    if (!raf && !reduced && !stopped) raf = requestAnimationFrame(loop);
  };
  let observer: IntersectionObserver | null = null;
  if (typeof IntersectionObserver === "function") {
    observer = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) start();
    });
    observer.observe(hero);
  }
  listen(document, "visibilitychange", () => {
    if (!document.hidden) start();
  });
  listen(window, "resize", size);
  size();
  color = readColor();
  tx = mx = W * 0.62;
  ty = my = H * 0.45;
  listen(hero, "pointermove", (event: PointerEvent) => {
    if (event.pointerType === "mouse") {
      const box = hero.getBoundingClientRect();
      tx = event.clientX - box.left;
      ty = event.clientY - box.top;
    }
  });
  listen(hero, "pointerleave", () => {
    if (fine) {
      tx = W * 0.62;
      ty = H * 0.45;
    }
  });
  if (reduced) draw(performance.now());
  else start();
  return () => {
    stopped = true;
    if (raf) cancelAnimationFrame(raf);
    observer?.disconnect();
  };
}

/** Les boutons suivent légèrement la souris. */
function magneticButtons(listen: Listen) {
  document.querySelectorAll<HTMLElement>(".btn").forEach((button) => {
    listen(button, "mousemove", (event: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.3;
      button.style.translate = `${x}px ${y}px`;
    });
    listen(button, "mouseleave", () => {
      button.style.translate = "";
    });
  });
}

/** Chaque réalisation s’incline vers la souris. */
function tiltWorks(listen: Listen) {
  const grid = document.getElementById("rg");
  if (!grid) return;
  let current: HTMLElement | null = null;
  const reset = () => {
    if (current) current.style.transform = "";
    current = null;
  };
  listen(grid, "mousemove", (event: MouseEvent) => {
    const figure = event.target instanceof Element ? event.target.closest(".rt") : null;
    const image = figure?.querySelector<HTMLElement>(".im") ?? null;
    if (image !== current) reset();
    if (!image) return;
    current = image;
    const rect = image.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    image.style.transform = `perspective(700px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) scale(1.02)`;
  });
  listen(grid, "mouseleave", reset);
}

/** Le repère de coupe d’imprimeur suit la souris et réagit aux éléments cliquables. */
function cropMarkCursor(listen: Listen): Cleanup {
  const mark = document.getElementById("rm");
  if (!mark) return () => {};
  let x = 0;
  let y = 0;
  let px = 0;
  let py = 0;
  let on = false;
  let raf = 0;
  listen(window, "pointermove", (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    x = event.clientX;
    y = event.clientY;
    if (!on) {
      on = true;
      px = x;
      py = y;
      mark.classList.add("on");
    }
    const target = event.target instanceof Element ? event.target : null;
    mark.classList.toggle("h", Boolean(target?.closest("a,button,select,input,textarea")));
  });
  listen(window, "pointerdown", () => mark.classList.add("d"));
  listen(window, "pointerup", () => mark.classList.remove("d"));
  listen(document.documentElement, "mouseleave", () => {
    on = false;
    mark.classList.remove("on");
  });
  const follow = () => {
    px += (x - px) * 0.2;
    py += (y - py) * 0.2;
    mark.style.transform = `translate3d(${px}px,${py}px,0)`;
    raf = requestAnimationFrame(follow);
  };
  follow();
  return () => cancelAnimationFrame(raf);
}
