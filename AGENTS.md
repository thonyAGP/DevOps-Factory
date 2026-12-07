# AGENTS.md — DevOps-Factory

<!-- agents-md:debut (partie générée : ne pas modifier à la main) -->
> Généré le 2026-12-07 depuis le catalogue (agp-platform/platform, commit 5b37f1b) par `gouvernance/outils/agents-md` : corriger le catalogue et régénérer, ne pas retoucher à la main.

Ce dépôt n'a pas de `CLAUDE.md` : ce fichier est le point d'entrée des agents.

## Rôle (`devops-factory`, gouvernance, actif)

Workflows GitHub de surveillance multi-dépôts (inventaire, santé CI, scans, veille, tableau de bord, rapports).
Hors rôle : ne ferme aucune boucle : 2 908 issues créées, aucune traitée par une PR ou un humain.

## Relations (identifiants du catalogue)

- Fournit : `detection-secrets` (partiel), `surveillance-silence` (partiel).
- Consomme : `rappels` de `boxmail-rappels`.
- Réimplémente localement (doublon connu) : `envoi-mail`, `notification-telegram`, `sauvegardes-bases`.
- Arêtes sortantes : `boxmail-rappels` (notification), `lb2i-fiscal-manager, casasync` (declenchement).
- Arêtes entrantes : aucune entrée au catalogue.
- Données possédées : aucune entrée au catalogue.
- Opportunités ouvertes : `OPP-notifications-alertes-vers-rappels`, `OPP-supervision-silence-traitements-planifies`, `OPP-envoi-courrier-guichet` et 4 autre(s) : `cli.mjs opportunites devops-factory`.

## Lancer, tester, construire (lu dans le dépôt)

- Paquets : pnpm (pnpm-lock.yaml) ; branche par défaut : `master`.
- Tester : `pnpm test` ; construire : non établi ; lancer : non établi ; types : `pnpm typecheck`.
- CI : 38 workflow(s) GitHub (ai-branding-guard.yml, ai-test-writer.yml, auto-fix-prettier.yml, auto-generate-tests.yml, …) ; hook pre-push : aucun (hooks versionnés : commit-msg, pre-commit).
- Dossiers principaux : `dashboard/`, `data/`, `docs/`, `scripts/`, `templates/`.

## Collaborer dans le parc

1. Avant de créer une capacité, une donnée ou un contrat : skill `ecosysteme` (usine-spec), `node "<skill>/scripts/cli.mjs" capacite <mots>` ; aussi `donnee`, `archives`, `opportunites devops-factory`, `lecons`.
2. Une capacité, donnée ou contrat créé ou retiré se déclare au catalogue (`gouvernance/LISEZ-MOI.md`, « Après une intervention »).
3. Toute redondance remarquée s'inscrit à `gouvernance/registres/opportunites.yaml`.

## Règles du propriétaire (partout)

- Ne jamais bloquer un développement en cours (ni reset, clean, stash ou force push sur un dossier de travail).
- Le réversible après vérification ; suppressions définitives, révocations de secrets, dépenses, modifications sensibles de production : sur autorisation.
- Ne jamais lire un fichier d'environnement (`.env*`) ni afficher un secret.

Référence : `gouvernance/PLAN-DIRECTEUR.md`, « Principes du propriétaire ».
<!-- agents-md:fin -->

## Notes du projet

Zone jamais réécrite : une ligne datée et vérifiable par enseignement d’une intervention.
