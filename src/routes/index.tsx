import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logo from "../assets/mara-logo.svg.asset.json";
import fond from "../assets/fond-impression.webp.asset.json";
import portrait from "../assets/founder/mara-portrait.webp.asset.json";
import auTravail from "../assets/founder/mara-ordinateur.webp.asset.json";
import enReportage from "../assets/founder/mara-appareil-photo.webp.asset.json";
import { MaraGallery } from "../components/mara-gallery";
import { MaraIcon, MaraIconSprite } from "../components/mara-icons";
import { MaraQuoteForm } from "../components/mara-quote-form";
import {
  ALL,
  activePromotions,
  founder,
  normalizeCategory,
  promotions,
  services,
  whatsappLink,
} from "../lib/mara-content";
import { startMaraEffects } from "../lib/mara-effects";
import {
  applyTheme,
  nextTheme,
  readTheme,
  saveTheme,
  themeIcons,
  themeLabels,
  type ThemeMode,
} from "../lib/mara-theme";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { categorie?: string } =>
    typeof search["categorie"] === "string" ? { categorie: search["categorie"] } : {},
  head: () => ({
    meta: [
      { title: "MARA DESIGN — Design, impression & personnalisation au Sénégal" },
      {
        name: "description",
        content:
          "Design graphique, sites web et applications mobiles, impression numérique, sérigraphie, audiovisuel et maintenance informatique à Dakar et Louga, par Serigne Moustapha Niang, dit MARA.",
      },
      { property: "og:title", content: "MARA DESIGN — Nous donnons vie à vos idées." },
      {
        property: "og:description",
        content:
          "Design graphique, web et mobile, impression, audiovisuel. Dakar, Louga et partout au Sénégal.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const strip = [
  "Logos",
  "Branding",
  "Sites web",
  "Applications mobiles",
  "Impression numérique",
  "Sérigraphie",
  "Sublimation",
  "Audiovisuel",
  "Maintenance informatique",
];
const heroTags = ["Design graphique", "Web & mobile", "Impression", "Audiovisuel"];
const socials = [
  ["fb", "Facebook", "https://www.facebook.com/share/1A4hadLBW5/?mibextid=wwXIfr"],
  [
    "ig",
    "Instagram",
    "https://www.instagram.com/serignemoustaphan?dmpr=MWt2YjFxeXc0ZjN6Zw%3D%3D&utm_source=qr",
  ],
  ["tt", "TikTok", "https://www.tiktok.com/@mara5526"],
  ["yt", "YouTube", "https://www.youtube.com/@MaraGraphicPrinter"],
  ["sc", "Snapchat", "https://snapchat.com/t/Br8hJflk"],
] as const;

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pill, setPill] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("auto");
  const [offers, setOffers] = useState<ReturnType<typeof activePromotions>>([]);
  const { categorie } = Route.useSearch();
  const navigate = Route.useNavigate();
  useEffect(() => {
    const saved = readTheme();
    setTheme(saved);
    applyTheme(saved);
    setOffers(activePromotions(promotions, new Date()));
    const stop = startMaraEffects({
      onPill: (value) => {
        setPill(value);
        setMenuOpen(false);
      },
    });
    return () => {
      stop();
      applyTheme("auto");
    };
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <a className="skip-link" href="#top">
        Aller au contenu
      </a>
      <div id="bgp" aria-hidden="true">
        <img id="pb" src={fond.url} alt="" width={587} height={405} />
      </div>
      <MaraIconSprite />
      <div className="mq" aria-hidden="true">
        &nbsp;
      </div>
      <header className={pill ? "pill" : undefined}>
        <div className="hb">
          <a href="#top" aria-label="MARA DESIGN, accueil">
            <img
              className="logo"
              src={logo.url}
              alt="Logo officiel MARA DESIGN Graphic Printer"
              width={896}
              height={577}
            />
          </a>
          <button
            id="mb"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="nv"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Menu
          </button>
          <nav id="nv" aria-label="Navigation principale" className={menuOpen ? "o" : undefined}>
            <a href="#top" onClick={closeMenu}>
              Accueil
            </a>
            <a href="#services" onClick={closeMenu}>
              Services
            </a>
            <a href="#realisations" onClick={closeMenu}>
              Réalisations
            </a>
            <a href="#apropos" onClick={closeMenu}>
              À propos
            </a>
            {offers.length > 0 && (
              <a href="#promos" onClick={closeMenu}>
                Promotions
              </a>
            )}
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </nav>
          <button
            id="th"
            type="button"
            title={themeLabels[theme]}
            aria-label={`${themeLabels[theme]}. Cliquer pour changer.`}
            onClick={() => {
              const mode = nextTheme(theme);
              setTheme(mode);
              applyTheme(mode);
              saveTheme(mode);
            }}
          >
            {themeIcons[theme]}
          </button>
          <a className="btn bc" href="#devis">
            Demander un devis
          </a>
        </div>
      </header>
      <main id="top">
        <section className="hero">
          <canvas id="ht" aria-hidden="true" />
          <div className="w hx">
            <div className="ey">MARA DESIGN · Graphic Printer</div>
            <div className="hx-g">
              <h1>
                <span>Designer</span>
                <span>
                  <em>Développeur</em>
                </span>
              </h1>
              <div className="hx-st">
                <span className="ph-bg ph-bg-n" aria-hidden="true" />
                <span className="ph-bg ph-bg-c" aria-hidden="true" />
                <div className="hx-ph">
                  <img
                    src={portrait.url}
                    alt={`Portrait de ${founder.name}, dit ${founder.alias}`}
                    width={900}
                    height={1200}
                    fetchPriority="high"
                  />
                </div>
                <p className="ph-np">
                  <b>{founder.alias}</b>
                  <span>
                    {founder.name}
                    <small>Designer · Développeur</small>
                  </span>
                </p>
              </div>
            </div>
            <p className="lead">
              Nous donnons vie à vos idées : design graphique, sites web et applications mobiles,
              impression sur tous supports et audiovisuel, avec un seul interlocuteur.
            </p>
            <ul className="hx-tags" aria-label="Spécialités">
              {heroTags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="cta">
              <a className="btn bn" href="#realisations">
                Voir nos réalisations
              </a>
              <a className="btn bc" href="#devis">
                Demander un devis
              </a>
            </div>
            <p className="zone">
              <b>Dakar</b> · <b>Louga</b> · Livraison partout au Sénégal
            </p>
          </div>
        </section>
        <div className="mq2" aria-hidden="true">
          <div className="tr">
            {[...strip, ...strip].flatMap((word, index) => [
              <span key={`w${index}`}>{word}</span>,
              <i key={`d${index}`}>●</i>,
            ])}
          </div>
        </div>
        {offers.length > 0 && (
          <section className="sec" id="promos">
            <div className="w rv in">
              <div className="ey">Offres du moment</div>
              <h2>Nos promotions</h2>
              <p className="sub">
                Des offres à durée limitée. Elles disparaissent automatiquement à la fin de la
                période.
              </p>
              <div className="pr-grid">
                {offers.map(({ promotion, end, badge }) => (
                  <article className="pr-card" key={promotion.t}>
                    {promotion.i && <img src={promotion.i} alt={promotion.t} loading="lazy" />}
                    <div className="pr-b">
                      <span className="pr-t">{badge}</span>
                      <h3>{promotion.t}</h3>
                      {promotion.d && <p>{promotion.d}</p>}
                      {promotion.offre && <p className="pr-o">{promotion.offre}</p>}
                      <p className="pr-d">
                        Jusqu’au{" "}
                        {end.toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                      <a
                        className="btn bc"
                        target="_blank"
                        rel="noopener noreferrer"
                        href={whatsappLink(
                          `Bonjour MARA DESIGN, je suis intéressé par la promotion : ${promotion.t}.`,
                        )}
                      >
                        Profiter de l’offre sur WhatsApp
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
        <section className="sec" id="services">
          <div className="w rv sx">
            <div>
              <div className="ey">Nos services</div>
              <h2>Ce que nous pouvons faire pour vous.</h2>
              <p className="sub">
                Du logo au site web, de l’impression à la vidéo : tout votre numérique au même
                endroit.
              </p>
              <div className="sx-l">
                {services.map((service, index) => (
                  <details key={service.title} name="services" open={index === 0}>
                    <summary>
                      <span className="n">{index + 1}.</span>
                      <span className="t">{service.title}</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 9l7 7 7-7" />
                      </svg>
                    </summary>
                    <div className="sx-b">
                      <p>{service.text}</p>
                      <ul>
                        {service.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <a href="#devis">Demander un devis →</a>
                    </div>
                  </details>
                ))}
              </div>
            </div>
            <div className="sx-ph">
              <img
                src={enReportage.url}
                alt={`${founder.name} en reportage, appareil photo en main`}
                width={900}
                height={1350}
                loading="lazy"
              />
            </div>
          </div>
        </section>
        <section className="sec soft" id="apropos">
          <div className="w rv ab">
            <div className="ab-st">
              <span className="ph-bg ph-bg-n" aria-hidden="true" />
              <span className="ph-bg ph-bg-c" aria-hidden="true" />
              <div className="ab-ph">
                <img
                  src={auTravail.url}
                  alt={`${founder.name} au travail sur son ordinateur`}
                  width={1100}
                  height={1139}
                  loading="lazy"
                />
              </div>
              <p className="ph-np">
                <b>MARA DESIGN</b>
                <span>
                  Graphic Printer
                  <small>Dakar · Louga</small>
                </span>
              </p>
            </div>
            <div>
              <div className="ey">À propos de moi</div>
              <h2>
                {founder.name}, dit <em>{founder.alias}</em>.
              </h2>
              <p className="sub">
                Designer web, développeur web et mobile et technicien en maintenance informatique,
                je pratique aussi l’infographie, la sérigraphie, l’impression numérique sur tous les
                supports et l’audiovisuel.
              </p>
              <p className="sub">
                En clair : presque tout ce qui touche au numérique. Je crée votre image, je
                l’imprime, je la mets en ligne et je vous accompagne, de l’idée à la livraison.
              </p>
              <ul className="hx-tags" aria-label="Compétences">
                {founder.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <div className="ab-c">
                <a href="tel:+221784282776">
                  <small>Contact</small>+221 78 428 27 76
                </a>
                <a href="mailto:maragraphicprinter@gmail.com">
                  <small>E-mail</small>maragraphicprinter@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="sec" id="realisations">
          <div className="w rv">
            <div className="ey">Réalisations</div>
            <h2>Un portfolio qui s’enrichit au fil des projets.</h2>
            <p className="sub">
              Logos, affiches, dépliants, packaging, sublimation, cadres photo et vidéos réalisés
              par MARA DESIGN. D’autres supports s’ajouteront au fil des projets.
            </p>
            <MaraGallery
              category={normalizeCategory(categorie)}
              onCategory={(value) => {
                void navigate({
                  search: value === ALL ? {} : { categorie: value },
                  replace: true,
                  resetScroll: false,
                });
              }}
            />
          </div>
        </section>
        <section className="sec soft" id="pourquoi">
          <div className="w rv">
            <div className="ey">Pourquoi MARA DESIGN</div>
            <h2>Une seule entreprise, de l’idée à l’objet.</h2>
            <div className="ag">
              {[
                ["Un interlocuteur unique", "Création, impression et personnalisation réunies."],
                ["Des supports variés", "Papier, grand format, textile, objets personnalisés."],
                ["Un devis sur mesure", "Selon vos dimensions, quantités et supports."],
                ["Partout au Sénégal", "Dakar, Louga et livraison dans toutes les régions."],
              ].map(([title, text]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="sec nv">
          <div className="w rv">
            <div className="ey">Comment ça marche</div>
            <h2>Un processus simple, étape par étape.</h2>
            <div className="pg">
              {[
                ["Vous décrivez votre besoin", "Par le formulaire de devis ou sur WhatsApp."],
                ["Nous vous répondons", "Avec une proposition adaptée à votre projet."],
                ["Création et validation", "Vous validez avant toute production."],
                ["Production et livraison", "Votre commande vous est livrée."],
              ].map(([title, text]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="sec" id="zone">
          <div className="w rv zn">
            <div>
              <div className="ey">Zone d’intervention</div>
              <h2>Dakar, Louga, et partout au Sénégal.</h2>
            </div>
            <div>
              <span className="chip">Dakar</span>
              <span className="chip">Louga</span>
              <p className="sub" style={{ marginTop: 10 }}>
                Nous livrons dans toutes les régions du Sénégal. Les modalités, frais et délais
                dépendent de la destination, du type de commande et de la production. Contactez-nous
                pour les connaître.
              </p>
            </div>
          </div>
        </section>
        <section className="sec soft" id="devis">
          <div className="w rv zn">
            <div>
              <div className="ey">Demander un devis</div>
              <h2>Parlons de votre projet.</h2>
              <p className="sub">
                Décrivez votre besoin, indiquez votre ville ou votre région : nous vous répondons
                avec une proposition adaptée.
              </p>
              <div className="cta" style={{ marginTop: 24 }}>
                <a
                  className="btn bc"
                  href={whatsappLink("Bonjour MARA DESIGN, je souhaite obtenir un devis.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Écrire sur WhatsApp
                </a>
                <a className="btn bn" href="tel:+221784282776">
                  Appeler
                </a>
              </div>
            </div>
            <div>
              <MaraQuoteForm />
            </div>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="w">
          <div className="fg">
            <div>
              <div className="lg">
                <img
                  className="logo"
                  src={logo.url}
                  alt="Logo officiel MARA DESIGN"
                  width={896}
                  height={577}
                  loading="lazy"
                />
              </div>
              <p>Design graphique, impression et personnalisation.</p>
            </div>
            <div>
              <h4>Contact</h4>
              <a href="tel:+221784282776">Téléphone : +221 78 428 27 76</a>
              <a className="wab" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <MaraIcon name="wa" />
                <span>
                  WhatsApp Business<small>+221 78 428 27 76</small>
                </span>
              </a>
              <a href="mailto:maragraphicprinter@gmail.com">maragraphicprinter@gmail.com</a>
              <p>Dakar · Louga · Sénégal</p>
            </div>
            <div>
              <h4>Réseaux sociaux</h4>
              <div className="soc">
                {socials.map(([icon, name, url]) => (
                  <a
                    key={icon}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} de MARA DESIGN`}
                    title={name}
                  >
                    <MaraIcon name={icon} />
                  </a>
                ))}
              </div>
              <p className="sn">Suivez nos réalisations et nos offres du moment.</p>
            </div>
          </div>
          <p className="copy">© MARA DESIGN 2026 · Tous droits réservés</p>
        </div>
      </footer>
      <a
        className="wa"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter MARA DESIGN sur WhatsApp"
      >
        <MaraIcon name="wa" />
        <span>WhatsApp</span>
      </a>
      <div id="rm" aria-hidden="true">
        <svg
          width="44"
          height="44"
          viewBox="-22 -22 44 44"
          fill="none"
          stroke="#02A6E3"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <circle r="8" />
          <path d="M-20 0H-4M4 0H20M0 -20V-4M0 4V20" />
        </svg>
      </div>
    </>
  );
}
