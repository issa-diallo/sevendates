# Seven Dates Original — Landing B2B

Landing page interactive en français pour présenter **Seven Dates Original** et prendre contact avec des distributeurs.

## Site public

🔗 https://issa-diallo.github.io/sevendates/

Déploiement automatique via GitHub Actions et GitHub Pages (source : GitHub Actions dans Settings → Pages).

## Design

Adaptation pour Seven Dates de la direction artistique du template `sprig (1).zip` fourni : canette animée et manipulable, effet liquide/bulles, mini-navigation par scènes et transitions fluides. La canette est une **illustration CSS** (pas un rendu produit officiel). Les parfums fictifs et le panier du template original ne sont pas repris.

## Fonctionnalités

- Hero animé avec canette inclinable à la souris / au toucher, bulles, mouvements et scènes « Original », « La recette », « Professionnels »
- Sections éditoriales et caractéristiques de Seven Dates Original
- Calculateur dynamique de volume : 1 à 5 camions complets, sans devis automatique
- FAQ interactive, navigation mobile et boutons de contact fonctionnels via e-mail
- Responsive, prise en compte de `prefers-reduced-motion`
- Aucune donnée fournisseur ni commission privée exposée

## Démarrer

```bash
npm install
npm run dev
```

Pour générer le site statique :

```bash
npm run build
npm run preview
```

Le build est dans `dist/`. Déploiement possible sur Vercel, Netlify, Cloudflare Pages ou sur tout hébergement statique.

## Sources et limites

- Composition, nutrition, palettes et DDM : fiche technique Seven Dates Original datée du 02/11/2026.
- Conditions commerciales : e-mail fournisseur communiqué par l'initiateur du projet (commande minimum 25 palettes, 86 400 canettes, expédition ≈ 8 semaines après confirmation).
- Les prix d'achat et commissions ne sont pas exposés publiquement. Une offre commerciale est établie sur demande.
- Certaines allégations et certifications nécessitent une validation de leur portée et de l'étiquetage final avant usage commercial définitif.
- Les conditions DAP en Suisse ne comprennent pas le dédouanement à l'importation.
- L'illustration n'est pas le packaging photographique officiel ; elle peut être remplacée par un visuel de marque autorisé.

## Contact

L'adresse destinataire des demandes est définie dans `src/App.jsx` par la constante `CONTACT`.

> Présentation commerciale indépendante, sans affiliation technique à la marque originale « Sprig ».
