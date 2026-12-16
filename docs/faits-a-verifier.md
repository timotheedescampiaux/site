# Faits à vérifier avant la bêta (état au 16/12/2026, après la vérification du jour : voir `verification-faits-2026-12.md`)

Signalés par l'audit pédagogique et par la revue de ChatGPT. Tant qu'un point n'est pas vérifié sur la source officielle, il n'apparaît **pas** dans une mission sous forme d'affirmation. On écrit « selon ton offre » ou « décembre 2026, à vérifier dans ton outil ».

| # | Point | Où | Statut |
|---|---|---|---|
| 1 | Date du passage de Le Chat à « Vibe » (Mistral) : fin mai ou 14/09/2026 ? Les docs se contredisent | missions-beta-2, `engine.js` (TOOLS), `programme.js` (m-carte) | ✅ Vérifié 16/12 : renommage le **28/05/2026** (help.mistral.ai, article 682992). Corrigé dans `programme.js` et l'onboarding |
| 2 | URL pré-remplie `chat.mistral.ai/chat?q=` | `engine.js` | ✅ Réglé 16/12 : lien `?q=` non documenté, retiré. Émile copie toujours le texte avant d'ouvrir l'outil |
| 3 | Modèle ChatGPT par défaut : GPT-5.6 « Luna » ou GPT-6 ? Le curseur Instant…Pro | missions-beta-1 | À vérifier (sources secondaires) |
| 4 | Gemini gratuit « Auto » seulement | missions-beta-1 | ✅ Vérifié 16/12 : depuis le 9/10/2026, Gemini gratuit est en « Auto » ; les niveaux d'effort sont réservés aux abonnés |
| 5 | Offre Claude « Ultra » et accès à Research | missions-beta-2 | ✅ Vérifié 16/12 : Research est réservé aux offres payantes (Pro, Max, Ultra, Team, Enterprise) et demande d'activer la recherche web |
| 6 | Libellé « Personnaliser → Skills » dans Claude ; chemin `.agents/skills/` pour Codex ; lien `learn.chatgpt.com` | missions-agents, `missions/skills.html` | ✅ Vérifié 16/12 : `learn.chatgpt.com` est une page officielle OpenAI (ChatGPT et Codex). Lien renommé. Les skills Claude demandent l'exécution de code |
| 7 | Quotas de recherche approfondie (« par semaine » ou par mois ?) | missions-beta-2 | Formuler « quota limité selon l'offre » |
| 8 | Réglages de données de Gemini (« Activité dans les applications Gemini ») absents de la fiche Caviarde | `missions/caviarde.html` | À ajouter |
| 9 | Plage Arcep de numéros fictifs | Caviarde | À vérifier |
| 10 | Calendrier de l'AI Act (reports en discussion, règlement modificatif 2026) | plan-beta, landing | À vérifier avant tout argument commercial |

## Formulations déjà corrigées dans les docs (à reporter dans les missions si elles réapparaissent)
- Ne plus écrire « quand elle ne sait pas, elle continue avec le même aplomb ». Écrire « sans source, elle complète avec du plausible ».
- Ne plus écrire « le mode réfléchi n'en sait pas plus ». Écrire « si l'info n'est ni dans ses sources ni sur le web, le mode réfléchi n'en sait pas plus ».
