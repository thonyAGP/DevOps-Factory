# Central Security Scan - 2026-11-30

Scans centralisés exécutés depuis DevOps-Factory (repo public = minutes gratuites). Les repos privés du plan Free n'ont ni Code Scanning ni quota Actions illimité.

**Total findings: 820** sur 28 repos _(sécurité uniquement — la duplication est mesurée en %, pas comptée ici)_

| Repo | Secrets (gitleaks) | SAST (semgrep) | Deps/Config (trivy) | Duplication (jscpd) |
|------|--------------------|----------------|---------------------|---------------------|
| DevOps-Factory | ⏭️ | 🔴 13 | 🔴 9 | 🔴 8.83% |
| ClubMedRoomAssignment | 🟢 0 | 🔴 15 | 🔴 88 | 🔴 3.27% |
| CasaSync | 🔴 2 | 🔴 11 | 🔴 15 | 🔴 3.36% |
| Livret_accueil_Au-Marais | 🔴 5 | 🔴 6 | 🔴 29 | 🔴 5.65% |
| Site_Au-marais | 🔴 6 | 🔴 7 | 🔴 53 | 🔴 12.96% |
| LecteurMagic | 🔴 4 | 🔴 19 | 🔴 70 | 🔴 10.23% |
| API_Claude | 🟢 0 | 🔴 6 | 🟢 0 | 🔴 16.62% |
| MCP_Quota_Claude | 🟢 0 | 🔴 6 | 🔴 36 | 🔴 13.41% |
| Statusline | 🟢 0 | 🔴 6 | 🔴 8 | 🔴 12.95% |
| Site_Greg-Assainissement | 🟢 0 | 🔴 9 | 🔴 3 | 🔴 20.15% |
| Site_1970_Plomberie | 🟢 0 | 🔴 6 | 🔴 29 | 🔴 15.84% |
| Thumbfast_createur_images | 🟢 0 | 🔴 9 | 🔴 29 | 🔴 14.69% |
| Utilitaire_Webapp | 🟢 0 | 🔴 6 | 🔴 18 | 🔴 13.17% |
| Site_Soraya | 🟢 0 | 🔴 6 | 🟢 0 | 🔴 13.23% |
| test_codingmenace | 🟢 0 | 🔴 6 | 🔴 3 | 🔴 20.15% |
| Lanceur_Claude | 🟢 0 | 🔴 10 | 🟢 0 | 🟢 0.3% |
| analyse-negocio | 🟢 0 | 🔴 6 | 🔴 25 | 🔴 12.11% |
| SqlConnectionTest | 🟢 0 | 🔴 6 | 🟢 0 | 🔴 19.88% |
| Zentra | 🔴 1 | 🔴 14 | 🔴 96 | 🔴 6.12% |
| LB2I-Fiscal-Manager | 🔴 2 | 🔴 16 | 🔴 16 | 🔴 4.12% |
| patrimo | 🟢 0 | 🟢 0 | 🟢 0 | 🔴 11.26% |
| Boxmail_cleaning | 🔴 5 | 🔴 19 | 🔴 3 | 🟢 2.97% |
| jira-tickets | 🟢 0 | 🔴 16 | 🟢 0 | 🔴 19.08% |
| FincaScout | 🟢 0 | 🔴 1 | 🔴 1 | 🔴 17.34% |
| patrimo | 🟢 0 | 🟢 0 | 🟢 0 | 🔴 11.26% |
| Boxmail_cleaning | 🔴 5 | 🔴 19 | 🔴 3 | 🟢 2.97% |
| jira-tickets | 🟢 0 | 🔴 16 | 🟢 0 | 🔴 19.08% |
| FincaScout | 🟢 0 | 🔴 1 | 🔴 1 | 🔴 17.34% |

> Les détails (fichiers, règles, CVE) ne sont jamais publiés ici : chaque repo concerné reçoit sa propre issue `central-scan` avec les localisations.

---
_Généré par central-scan.ts — hebdomadaire, lundi 5h UTC_
