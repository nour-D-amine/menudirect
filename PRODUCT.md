# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + Tailwind CSS, base de composants shadcn/ui personnalisée,
Motion pour les animations. Choix confirmé par le propriétaire le 1er décembre
2026. Déployé par Vercel depuis `main` (projet `menudirect`, domaine
`www.menudirect.fr`). Les règles de stack UI du propriétaire vivent dans
`design.md` (section « Règles de stack UI »).

## Users

Gérants de snacks, kebabs, tacos, burgers et pizzerias indépendants. Peu de
temps, pas techniciens, en plein service une bonne partie de la journée. Ils
découvrent MenuDirect sur leur téléphone (lien, Instagram, bouche-à-oreille) et
doivent comprendre en quelques secondes ce que ça change pour leur restaurant.

## Product Purpose

Le site vitrine convertit un gérant en conversation : il écrit sur WhatsApp au
fondateur. Le produit présenté est MenuDirect, la commande directe depuis
WhatsApp pour restaurants indépendants.

## Positioning

Le client du restaurant écrit sur WhatsApp, reçoit le lien de la carte du
restaurant, compose sa commande sur une page dédiée à ce seul restaurant, puis
reçoit son récapitulatif sur WhatsApp. La commande arrive dans l'outil que le
restaurant utilise déjà. Pas de commission par commande, pas de marketplace :
le restaurant garde la relation et les numéros de ses clients.

## Operating Context

- Parcours client : WhatsApp → lien de la carte → choix des plats et options →
  retrait ou livraison (frais affichés avant validation) → confirmation sur la
  page → récapitulatif WhatsApp.
- Pas d'application à installer, pas de compte client, téléphone jamais
  redemandé (il vient de WhatsApp), prénom mémorisé.
- Transmission au restaurant : caisse via HubRise ou Arpelin, tablette et
  imprimante cuisine fournies, ou Manager MenuDirect.
- Manager du restaurant : commandes, carte et ruptures, promotions et box,
  encaissements du jour, analyses.

## Capabilities and Constraints

- Capacités réelles : carte illustrée par restaurant, options et suppléments,
  retrait et livraison avec zones et frais calculés côté serveur, précommande
  avant l'ouverture, plusieurs cuisines pour un même restaurant, fidélité
  (cagnotte, jeu), code de première commande, campagnes WhatsApp aux clients
  ayant donné leur accord, import du menu assisté par IA.
- **Pas de paiement en ligne.** Ne jamais écrire que le client paie dans la
  conversation ou sur la page.
- Ne pas promettre « zéro erreur », « opérationnel en 24 h » ni un chiffre non
  mesuré chez un client MenuDirect.
- Tarifs : jamais affichés sur le site ; le détail se donne sur WhatsApp.
  Formule retenue : « 0 % de commission sur vos ventes », toujours avec
  « tarif fixe » ; jamais « sans commission » seul, ni « gratuit ».
- Action unique : « Écrire sur WhatsApp » vers le numéro du fondateur,
  07 85 55 70 54 (`https://wa.me/33785557054`), défini une seule fois dans le code.

## Brand Commitments

- Nom : MenuDirect. Langue : français, tutoiement exclu, phrases courtes.
- Logo existant : `frontend/logo-clean.png` (ancien site).
- Inspiration de niveau de finition citée par le propriétaire : chataigne.ai/fr
  (référence de qualité, pas un monde visuel à copier).

## Evidence on Hand

- Restaurants clients citables avec nom et logo (accord du propriétaire,
  1er décembre 2026) : Krunchy Spot, O'Délice, Crousty's Tacos.
- Photos de plats Krunchy Spot et interface réelle de la carte MenuDirect dans
  le dépôt `Snack-Flow-System` (`static/krunchyspot/assets/`,
  `templates/menudirect_app.html`).
- Aucun témoignage, chiffre de vente ou étude de cas MenuDirect n'est
  disponible : n'en inventer aucun. Les témoignages américains de l'ancien site
  (247waiter, WhatsOrder) ne concernent pas MenuDirect et sont retirés.

## Product Principles

1. Montrer le vrai produit plutôt que le promettre.
2. Ne rien affirmer que MenuDirect ne fait pas aujourd'hui.
3. Le restaurant garde ses outils, ses clients et ses marges.
4. Un gérant pressé comprend tout sur son téléphone, en un pouce.

## Accessibility & Inclusion

Mobile d'abord, contraste AA, navigation clavier, animations réduites quand
l'utilisateur le demande (`prefers-reduced-motion`).
