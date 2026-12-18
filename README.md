# MARA DESIGN — site portfolio

Site vitrine de MARA DESIGN (design graphique, impression, personnalisation — Dakar et Louga).
C'est un site « statique » : de simples fichiers, sans base de données ni installation.

## 1. Ce que contient le dossier

```
mara-design-portfolio/
├── index.html            ← la page (textes, sections, coordonnées)
├── css/
│   ├── style.css         ← couleurs, typographie, sections, animations
│   └── responsive.css    ← adaptations téléphone / tablette / ordinateur
├── js/
│   ├── main.js           ← menu, thème clair/sombre, animations, formulaire de devis
│   └── gallery.js        ← affichage des réalisations et des promotions
├── data/
│   ├── gallery.json      ← LA LISTE DE VOS RÉALISATIONS (à modifier vous-même)
│   └── promotions.json   ← LA LISTE DE VOS PROMOTIONS (à modifier vous-même)
├── images/
│   ├── logo/             ← logo officiel (mara-design-logo.svg et .webp)
│   ├── realisations/     ← créations graphiques : logos, dépliants, cartes, flyers
│   ├── portfolio/        ← affiches, grands formats, signalétique
│   ├── impressions/      ← impressions : cadres photo, étiquettes, packaging
│   ├── produits/         ← produits personnalisés : mugs, sacs, rubans, gourdes
│   ├── promotions/       ← images de vos promotions
│   └── site/             ← image de fond du site
├── videos/               ← vos vidéos (.mp4)
└── assets/
    ├── icons/            ← icône de l'onglet du navigateur (favicon.png)
    └── fonts/            ← police Manrope
```

## 2. Ouvrir le projet dans VS Code (Mac)

1. Ouvrez **Visual Studio Code**.
2. Menu **Fichier → Ouvrir le dossier…** et choisissez `mara-design-portfolio`.
3. Installez une seule fois l'extension **Live Server** : icône « Extensions » (les 4 carrés à gauche), cherchez `Live Server`, cliquez **Installer**.
4. Cliquez sur **Go Live** en bas à droite. Le site s'ouvre dans votre navigateur et se met à jour à chaque enregistrement.

> Important : n'ouvrez pas `index.html` par un double-clic. Le navigateur bloque alors la lecture de
> `gallery.json` et les réalisations ne s'affichent pas. Utilisez toujours **Go Live**.
>
> Sans extension, dans le Terminal de VS Code : `python3 -m http.server 8000`, puis ouvrez `http://localhost:8000`.

## 3. Où trouver le logo

`images/logo/mara-design-logo.svg` (celui affiché sur le site) et `images/logo/mara-design-logo.webp` (version image).
Pour le remplacer, gardez exactement le même nom de fichier.

## 4. Ajouter une nouvelle réalisation

1. **Préparez l'image** : format `.webp` ou `.jpg`, environ 900 px de large. Nom simple, en minuscules, sans espace ni accent :
   `mugs-entreprise-sonatel.webp` ✅  `Mugs Été 2027.JPG` ❌
2. **Copiez-la dans le bon dossier** (`images/produits/` pour un mug, `images/portfolio/` pour une affiche…).
3. **Ouvrez `data/gallery.json`** et ajoutez un bloc dans la liste `"realisations"`. L'ordre de la liste est l'ordre d'affichage.

```json
{
  "titre": "Mugs Sonatel personnalisés",
  "categorie": "sublimation",
  "image": "images/produits/mugs-entreprise-sonatel.webp"
},
```

4. **Enregistrez** (`Cmd + S`). La réalisation apparaît dans la galerie et dans le bon filtre.

Règles à respecter dans un fichier `.json` :

- chaque bloc est entre `{ }` et les blocs sont séparés par une **virgule** ;
- **pas de virgule après le dernier bloc** de la liste ;
- les textes sont entre guillemets droits `"…"`.

Si une erreur se glisse dans le fichier, le site affiche un message à la place de la galerie.

### Les catégories disponibles

| `"categorie"`      | Filtre affiché   | Dossier conseillé      |
| ------------------ | ---------------- | ---------------------- |
| `logo`             | Logos            | `images/realisations/` |
| `flyer`            | Flyers           | `images/realisations/` |
| `depliant`         | Dépliants        | `images/realisations/` |
| `brochure`         | Brochures        | `images/realisations/` |
| `carte`            | Cartes           | `images/realisations/` |
| `branding`         | Branding         | `images/realisations/` |
| `affiche`          | Affiches         | `images/portfolio/`    |
| `signaletique`     | Signalétique     | `images/portfolio/`    |
| `cadre`            | Cadres photo     | `images/impressions/`  |
| `packaging`        | Packaging        | `images/impressions/`  |
| `serigraphie`      | Sérigraphie      | `images/produits/`     |
| `sublimation`      | Sublimation      | `images/produits/`     |
| `personnalisation` | Personnalisation | `images/produits/`     |
| `autre`            | Autres           | `images/portfolio/`    |

Un filtre n'apparaît sur le site que s'il contient au moins une réalisation.
Pour créer une nouvelle catégorie, ajoutez une ligne dans la liste `"categories"` au début de `gallery.json`.

### Options facultatives

- `"description": "…"` : texte lu par les moteurs de recherche et les lecteurs d'écran (il n'est pas affiché à l'écran).
- `"cadrage": "cover"` (l'image remplit le cadre, bords coupés) ou `"contain"` (l'image entière est visible).

## 5. Ajouter une vidéo

1. Copiez la vidéo `.mp4` dans `videos/` (idéalement moins de 3 Mo, format vertical).
2. Copiez une image de couverture dans le dossier d'images correspondant.
3. Ajoutez un bloc avec la ligne `"video"` :

```json
{
  "titre": "Gourde isotherme (sublimation)",
  "categorie": "sublimation",
  "image": "images/produits/gourde-isotherme-sublimation.webp",
  "video": "videos/gourde-isotherme-sublimation.mp4"
},
```

La vidéo apparaît aussi dans le filtre **Vidéos**. Elle n'est téléchargée que lorsqu'un visiteur clique dessus.

## 6. Supprimer une réalisation

1. Dans `data/gallery.json`, supprimez son bloc `{ … }` (et la virgule en trop s'il était le dernier).
2. Supprimez son image (et sa vidéo) dans les dossiers.

## 7. Modifier un titre ou une description

- **Titre d'une réalisation** : changez le texte après `"titre":` dans `data/gallery.json`.
- **Textes du site** (services, slogan, coordonnées) : ouvrez `index.html`, cherchez le texte avec `Cmd + F` et modifiez-le entre les balises.
- **Numéro WhatsApp** : il se trouve dans `index.html` (liens `wa.me/221784282776`) et en haut de `js/main.js`.

## 8. Publier une promotion

Ouvrez `data/promotions.json`. La liste `"promotions"` est vide : aucune promotion n'est affichée.
Copiez le bloc `"modele_a_copier"` dans la liste et adaptez-le :

```json
{
  "promotions": [
    {
      "titre": "Mugs personnalisés : offre de rentrée",
      "description": "Texte court qui présente l'offre.",
      "offre": "Ce que le client obtient",
      "image": "images/promotions/offre-mugs.webp",
      "debut": "2027-01-01",
      "fin": "2027-01-31"
    }
  ]
}
```

- Les dates s'écrivent `AAAA-MM-JJ`. Seuls `"titre"` et `"fin"` sont obligatoires.
- La promotion s'affiche à partir de `debut` et **disparaît toute seule** après `fin`. La rubrique « Promotions » apparaît alors dans le menu.
- Pour la retirer plus tôt, supprimez son bloc.
- N'indiquez que des offres réelles : le site affiche exactement ce que vous écrivez.

## 9. Enregistrer et envoyer sur GitHub

La première fois (dans le Terminal de VS Code, menu **Terminal → Nouveau terminal**) :

```bash
git init
git add .
git commit -m "Site MARA DESIGN"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/mara-design-portfolio.git
git push -u origin main
```

(Créez d'abord un dépôt vide nommé `mara-design-portfolio` sur github.com.)

Ensuite, après chaque modification :

```bash
git add .
git commit -m "Ajout de nouvelles réalisations"
git push
```

## 10. Mettre le site en ligne (gratuit)

Aucune commande de construction n'est nécessaire : le site se publie tel quel.

**Cloudflare Pages** — *Workers & Pages → Créer → Pages → Connecter à Git*, choisissez le dépôt, puis :

| Réglage                  | Valeur        |
| ------------------------ | ------------- |
| Framework preset         | `None`        |
| Build command            | *(laisser vide)* |
| Build output directory   | `/`           |

**Vercel** — *Add New → Project*, importez le dépôt, puis : Framework Preset `Other`, Build Command vide, Output Directory vide.

Dans les deux cas, chaque `git push` met le site à jour automatiquement en une minute environ.

## 11. Si une image ne s'affiche pas

1. Le nom dans `gallery.json` doit être **exactement** celui du fichier, majuscules et extension comprises
   (`Photo.JPG` et `photo.jpg` sont deux fichiers différents une fois en ligne).
2. Le chemin commence par `images/…` ou `videos/…`, sans `/` au début.
3. Dans le navigateur : clic droit → **Inspecter** → onglet **Console**. Le site y écrit « Image introuvable : … » avec le chemin fautif.

## 12. Ce que le site ne fait pas

Il n'y a pas d'espace d'administration dans le navigateur : ajouter ou supprimer une image en ligne, sans passer par les
fichiers, demande une base de données ou un service externe (CMS), donc un hébergement différent. La méthode ci-dessus
(copier l'image + modifier `gallery.json`) reste gratuite et fonctionne sur tout hébergement statique.
Le formulaire de devis n'enregistre rien : il prépare un message WhatsApp que le visiteur envoie lui-même.
