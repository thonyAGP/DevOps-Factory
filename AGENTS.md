# AGENTS.md — DevOps-Factory

<!-- agents-md:debut (partie générée : ne pas modifier à la main) -->

> Généré le 2026-12-14 depuis le catalogue (agp-platform/platform, commit e5a1916) par `gouvernance/outils/agents-md` : corriger le catalogue et régénérer, ne pas retoucher à la main.

Ce dépôt n'a pas de `CLAUDE.md` : ce fichier est le point d'entrée des agents.

## Rôle (`devops-factory`, gouvernance, actif)

Workflows GitHub de surveillance multi-dépôts (inventaire, santé CI, scans, veille, tableau de bord, rapports).
Hors rôle : ne traite pas lui-même ce qu'il signale : il ouvre des issues ; aucune fermeture par une PR ou par un humain constatée (chiffre au registre des risques).

## Relations (identifiants du catalogue)

- Fournit : `detection-secrets` (partiel), `surveillance-silence` (partiel).
- Consomme : aucune entrée au catalogue.
- Réimplémente localement (doublon connu) : `envoi-mail`, `notification-telegram`, `sauvegardes-bases`.
- Arêtes sortantes : `boxmail-rappels` (lecture), `lb2i-fiscal-manager` (declenchement), `casasync` (declenchement).
- Arêtes entrantes : aucune entrée au catalogue.
- Données possédées : aucune entrée au catalogue.
- Opportunités ouvertes : 7, à classer par fonctionnalité : `cli.mjs opportunites devops-factory <mots>`.

## Lancer, tester, construire (lu dans le dépôt)

- Paquets : pnpm (pnpm-lock.yaml) ; branche par défaut : `master`.
- Tester : `pnpm test` ; construire : non établi ; lancer : non établi ; types : `pnpm typecheck`.
- CI : 38 workflow(s) GitHub (ai-branding-guard.yml, ai-test-writer.yml, auto-fix-prettier.yml, auto-generate-tests.yml, …) ; hook pre-push : aucun (hooks versionnés : commit-msg, pre-commit).
- Dossiers principaux : `dashboard/`, `data/`, `docs/`, `scripts/`, `templates/`.

## Collaborer dans le parc

1. Avant de créer OU de modifier une fonctionnalité, une donnée ou un contrat : skill `ecosysteme` (usine-spec), `node "<skill>/scripts/cli.mjs" capacite <mots>` et `opportunites devops-factory <mots>` (sans projet : `opportunites <mots>`) ; aussi `donnee`, `archives`, `lecons`.
2. Opportunité reportée : relire sa condition ; si l'intervention la remplit, le signaler au propriétaire, sans ouvrir de chantier. Noter au cadrage : `Decision : OPP-… = exploitee | non_pertinente | condition_remplie_signalee | reportee`.
3. Capacité, donnée ou contrat créé ou retiré : le déclarer au catalogue (`gouvernance/LISEZ-MOI.md`) ; redondance remarquée : `registres/opportunites.yaml`.

## Règles du propriétaire (partout)

- Ne jamais bloquer un développement en cours (ni reset, clean, stash ou force push sur un dossier de travail).
- Le réversible après vérification ; suppressions définitives, révocations de secrets, dépenses, modifications sensibles de production : sur autorisation.
- Ne jamais lire un fichier d'environnement (`.env*`) ni afficher un secret.

Référence : `gouvernance/PLAN-DIRECTEUR.md`, « Principes du propriétaire ».

<!-- agents-md:fin -->

## Notes du projet

Zone jamais réécrite : une ligne datée et vérifiable par enseignement d’une intervention.
