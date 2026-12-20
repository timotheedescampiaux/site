> **Abandonné (D020, 20/12/2026).** Le fondateur a rejeté cette piste grand public : visuel, vrais outils tiers, côté gadget et mécanique. Retour à la v37 et à la cible professionnelle. Conservé pour mémoire, à ne pas reproposer.

# Refonte B2C · synthèse du débat Claude × ChatGPT (B067)

On est parti d'une page blanche : les 8 agents (4 Claude, 4 ChatGPT) ne connaissaient pas le produit existant. Le débat croisé (`debat-claude.md`, `debat-gpt.md`) arbitre ensuite entre leurs propositions. Cible : un particulier « légèrement à l'aise avec l'IA », qui connaît quelques prompts mais pas les outils. On veut qu'il découvre ce qui existe, juge seul ce qui lui sert, le mette en place chez lui et y prenne du plaisir.

## Ce sur quoi les 8 agents et les 2 camps sont d'accord

1. **De vrais outils, dans la vraie vie.** La simulation sert seulement à goûter un outil en moins d'une minute. La mission se joue ensuite dans un outil réel, sur le téléphone du joueur.
2. **Jeter un outil compte autant que le garder.** La compétence visée, c'est de savoir trier.
3. **La victoire se joue hors de l'app** : le jour où l'on se ressert d'un outil sans qu'on nous le demande.
4. **Une collection personnelle** : une étagère d'outils gardés, chacun avec une étiquette écrite par le joueur (« Ça me sert quand… »), et un tiroir pour les outils écartés, qu'on peut consulter.
5. **Pas de série quotidienne punitive.** Les nouveautés arrivent chaque semaine et il n'y a aucun retard à rattraper.
6. **Le téléphone d'abord, moins de 10 minutes, gratuit ou gratuit avec limites, au plus un compte tiers par mission.**
7. **La prudence intervient au moment utile, pas en cours préalable** : masquer ses informations avant d'envoyer un courrier, repérer une image truquée quand on en génère une.

## La boucle retenue

**Choisir → Parier → Goûter → Emporter → Trancher → (J+7) Ça t'a resservi ?**

| Temps | Geste | Origine |
|---|---|---|
| 10 s | **Choisir** une carte parmi 3 : une galère, une expérience créative, une curiosité. La durée, le coût et la compatibilité sont affichés. | gpt-1, gpt-3 |
| 5 s | **Parier** : « Il arrivera à effacer la jetée entière ? » ou « Gadget, sympa, ou je m'en servirai tout le temps ? » | gpt-1, gpt-4 |
| 1–2 min | **Goûter** sur un exemple fourni : un résultat en moins d'une minute, puis une **carte catastrophe** (« le four est en panne ») et le droit de prendre l'IA en défaut | gpt-1, gpt-3, claude-3 |
| 3–5 min | **Emporter** : ouvrir l'outil réel avec un guide adapté à l'appareil, et créer quelque chose de réutilisable (raccourci, réglage, modèle). Une installation interrompue reste accessible plus tard. | claude-3, gpt-2 |
| 10 s | **Trancher** : « Je garde », « À retester » ou « Pas pour moi », puis écrire une étiquette d'une ligne | claude-1, gpt-3 |
| J+7 | **Une seule relance, à l'heure choisie** : « Resservi sans qu'on te le demande ? » | claude-1, claude-2 |

La **progression** repose sur l'autonomie. Au début, le jeu nomme l'outil. Ensuite, le joueur compare deux approches. À la fin, il résout un problème avec les outils de son choix. Une **saison** se termine par un « grand ménage » : on ne garde que ses 3 à 5 meilleurs outils (claude-4).

## Les 12 missions de la saison 1 (fusion des deux listes)

| # | Mission | On découvre | On emporte | Durée |
|---|---|---|---|---|
| 1 | **Le frigo parle** (avec la carte « four en panne ») | Un assistant qui lit une photo | Un raccourci vers l'assistant et une consigne réutilisable | 5–6 min |
| 2 | **Le menu mystère** | La traduction par la caméra | Un accès rapide et un pack de langue hors ligne | 5 min |
| 3 | **Le perroquet de poche** | La dictée qui range un monologue | Un raccourci qui transforme une note vocale en liste | 5–6 min |
| 4 | **La photo qu'on croyait ratée** | La gomme générative, et ses limites | La fonction activée dans sa galerie | 6–7 min |
| 5 | **Vrai ou faux ?** | Les voix clonées et les images truquées | Une phrase-code familiale, convenue de vive voix | 7 min |
| 6 | **Le coffre-fort** | Ce que les outils gardent des conversations | Ses propres réglages de confidentialité | 6 min |
| 7 | **Le courrier qui fait peur** | Le résumé d'un document | Le réflexe « je masque, puis je demande » et une vérification à la source | 8 min |
| 8 | **L'hymne de la vaisselle** | La génération musicale | Son morceau préféré | 7–8 min |
| 9 | **Panique à Rome** | La conversation vocale en langue étrangère | Un partenaire de langue sauvegardé | 7–9 min |
| 10 | **Le détective du dimanche** et **Piège à bobards** | La recherche avec sources, et les affirmations douteuses | Une consigne de vérification | 8–10 min |
| 11 | **Radio Canapé** | Un article transformé en discussion audio | Un carnet d'écoute | 7–8 min |
| 12 | **Dimanche sous la pluie** (finale de saison) | Combiner librement plusieurs outils, avec une grève du tram en imprévu | Un itinéraire vérifié | 12 min |

Missions reportées en saison 2 : Le conteur du soir, Le faussaire familial, La mémoire de la maison, Le facteur du futur, Mon assistant sur mesure.

## La première session (5 min, sans compte)

1. Trois cartes : « J'ai faim », « Sauve ma photo », « Fais-moi rire ».
2. Le joueur touche « J'ai faim ». Il voit un frigo illustré et parie qu'on peut en tirer un vrai dîner.
3. Trois idées de plats s'affichent, pré-calculées. Il repère l'ingrédient inventé par l'IA : premier piège déjoué.
4. Carte catastrophe « four en panne » : la recette s'adapte.
5. « Tu veux ça chez toi ? » La consigne se copie en un geste. Le joueur ouvre l'assistant qu'il a déjà et l'essaie sur **son** frigo (en photo ou en tapant la liste). Celui qui n'a pas d'assistant met la mission de côté.
6. Verdict, étiquette, résultat du pari. Le premier outil se pose sur l'étagère.
7. Il choisit l'heure de sa relance, ou la refuse. Un aperçu de la mission suivante s'affiche.

## Les décisions qui reviennent au fondateur

1. **Ce qu'on vend en premier : le soulagement ou l'émerveillement ?** Les deux camps votent pour attirer par l'émerveillement, puis convaincre par l'utilité, avec deux portes d'entrée.
2. **Ce qui valide une mission.** Les deux camps proposent une validation graduée :
   - « découvert » dès le verdict, même sur une simple démonstration ;
   - « installé » après une configuration réelle ;
   - « adopté », en or, quand le joueur déclare l'avoir réutilisé à J+7.
   Cela rompt avec l'ancien principe « pas de vraie IA » : la mission passe par de vrais outils tiers.
3. **Ce qu'est une réussite : un compagnon qu'on ouvre tous les jours, ou une expérience dont on sort satisfait avec 3 outils ?** Les huit agents posent cette question. Les deux camps votent pour l'expérience dont on sort, organisée en saisons.
4. **Nommer des outils précis ou seulement des catégories ?**
   - Des outils précis rendent l'installation plus rapide, mais ils vieillissent vite et mettent des marques en avant.
   - Des catégories restent neutres et durables.
   - Proposition hybride : les missions sont écrites par geste et par catégorie, et des fiches « où le trouver sur ton téléphone » sont mises à jour à part.

## Décisions du fondateur (19/12, D019)

Les 4 recommandations sont retenues :
1. Deux portes d'entrée.
2. Validation graduée, avec de vrais outils.
3. Saisons et outils adoptés.
4. Hybride : missions par catégorie, fiches « où le trouver » à part.
