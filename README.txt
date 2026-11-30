WOW GOLD ADVISOR — GRATUIT / CLOUDFLARE WORKERS
================================================

Marché préconfiguré :
  WoW Forever / Americas (US) / Normal / Alliance
  API market ID : forever.normal.alliance.us

CONTENU
-------
- public/index.html : interface web responsive
- worker.js         : proxy API côté serveur
- wrangler.json     : configuration Cloudflare Workers + Static Assets

AUCUN PAIEMENT
--------------
Cloudflare Workers Free suffit pour démarrer dans les quotas gratuits.
Le site utilise l'URL gratuite *.workers.dev ; aucun nom de domaine payant.
Le profil du personnage est stocké dans le navigateur (localStorage), sans compte.
Les prix AHledger sont consultés à la demande et ne sont pas archivés dans une base.
Le proxy transmet les en-têtes Cache-Control d'AHledger et n'allonge pas leur durée.

DÉPLOIEMENT
-----------
1. Créer un compte gratuit Cloudflare : https://dash.cloudflare.com/sign-up
2. Installer Node.js LTS : https://nodejs.org/
3. Dézipper le dossier sur l'ordinateur.
4. Ouvrir un terminal dans le dossier wow-gold-advisor-free.
5. Exécuter :
      npx wrangler login
      npx wrangler deploy
6. Accepter l'installation de Wrangler si demandé.
7. Cloudflare affichera une URL du type https://wow-gold-advisor.<compte>.workers.dev

CLÉ API AHLEDGER (OPTIONNELLE MAIS CONSEILLÉE)
----------------------------------------------
Une clé gratuite AHledger n'est pas obligatoire pour tester.
À partir du 10 décembre 2026, l'accès sans clé est limité à 30 requêtes/minute
et 7 jours d'historique ; une clé gratuite permet 300 requêtes/minute et
30 jours d'historique pour les outils communautaires non commerciaux.

Créer la clé : https://ahledger.com/account
Puis dans le terminal :
      npx wrangler secret put AHLEDGER_API_KEY
Coller la clé quand Wrangler le demande. Ne jamais mettre la clé dans index.html,
dans un dépôt public ou dans un message.

LICENCE / ATTRIBUTION AHLEDGER
------------------------------
Cette application est prévue comme outil communautaire gratuit, sans publicité,
sans abonnement, sans sponsoring et sans revente de données.
Elle crédite AHledger avec un lien sur les vues de prix.
Ne pas conserver les réponses API au-delà de leur Cache-Control.
Ne pas construire d'archive, dataset ou modèle à partir des réponses.
Si le projet devient monétisé, il faudra une licence commerciale AHledger.

LIMITES / SÉCURITÉ
------------------
- L'application est publique et en lecture seule vis-à-vis de l'API AHledger.
- Les profils restent sur l'appareil de chaque visiteur.
- Il n'y a pas encore de comptes, de synchronisation multi-appareils ni de
  stockage de données personnelles.
- Cloudflare Workers Free a des quotas (notamment 100 000 requêtes/jour).
- Les quotas gratuits peuvent être atteints ; le service peut alors être
  temporairement limité. Ne pas activer de plan payant.
- L'API AHledger ne garantit pas qu'un item ait des scans : latest peut être null.
- Les prix sont en cuivre dans l'API ; 10 000 cuivre = 1 PO.
- Les données de marché sont indicatives, pas une garantie de vente.

NOTE
----
Ce MVP est un premier déploiement technique. Vérifier les réponses de l'API
en production et ajuster les champs de rendu si AHledger fait évoluer son schéma.
