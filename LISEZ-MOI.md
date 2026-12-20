# MARA DESIGN — code complet du site

Ce dossier contient tout le code du site MARA DESIGN tel qu'il est aujourd'hui
(photos, section « À propos de moi », services, réalisations, devis WhatsApp).

## Ouvrir le site sur votre ordinateur

1. Installez **Node.js** (version 20 ou plus récente) : https://nodejs.org
2. Ouvrez ce dossier dans **VS Code** (Fichier → Ouvrir le dossier).
3. Ouvrez le terminal de VS Code (Terminal → Nouveau terminal) et tapez :

   ```
   npm install
   npm run dev
   ```

4. Ouvrez l'adresse affichée dans le terminal (par exemple http://localhost:8080).

Remarque : ce site ne s'ouvre pas avec « Go Live » ni en double-cliquant sur un
fichier ; il faut utiliser les deux commandes ci-dessus.

## Où modifier quoi

| Ce que vous voulez changer | Fichier |
| --- | --- |
| Textes et sections de la page d'accueil | `src/routes/index.tsx` |
| Services, réalisations, promotions, numéro WhatsApp | `src/lib/mara-content.ts` |
| Couleurs, tailles, mise en page | `src/styles/mara.css` |
| Galerie des réalisations | `src/components/mara-gallery.tsx` |
| Formulaire de devis | `src/components/mara-quote-form.tsx` |
| Animations | `src/lib/mara-effects.ts` |

## Images et vidéos

Les images et vidéos sont dans `public/__l5e/assets-v1/`. Chaque fichier
`src/assets/*.asset.json` indique l'adresse (`url`) de l'image correspondante.
Pour remplacer une image, gardez le même nom de fichier dans le même dossier.

## Important

Les modifications faites sur votre ordinateur ne reviennent pas automatiquement
dans Lovable. Pour travailler des deux côtés, connectez le projet à GitHub
depuis les paramètres du projet dans Lovable.
