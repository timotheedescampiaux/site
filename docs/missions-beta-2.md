# Contenu des missions « Collable ? Caviarde ! » et « Recherche approfondie » (bêta, v1)

**Statut** : contenu rédigé par Claude le 11/12/2026, d'après les principes v1 (`docs/principes-missions.md`). La mise en forme et les moteurs de jeu viendront ensuite.
**Données** : toutes les personnes, entreprises, chiffres, numéros et sources des exemples sont **fictifs**.
**Daté** : les noms de réglages et de fonctions ont été vérifiés le 11/12/2026 (sources en fin de fichier). Ce qui n'a pas pu être confirmé est marqué **À VÉRIFIER**.
**Point d'actualité** : le 11/12/2026, **Le Chat de Mistral s'appelle « Vibe »** (renommé fin mai 2026 ; chat.mistral.ai mène toujours à Vibe). Dans les textes destinés à l'utilisateur, on écrit « Vibe (ex-Le Chat) ».

---

## Mission « Collable ? Caviarde ! » (P4, niveau 1)

**L'idée à retenir.** Avant de coller, tu tries : **vert** je colle, **orange** je caviarde d'abord, **rouge** je ne colle pas. Et tu caviardes **avant** de coller, jamais après.

**Promesse.** En 5 minutes, tu sais ce que tu peux donner à une IA, et tu sais rendre un vrai document de travail collable sans lui faire perdre son utilité.

**Pour qui, quand.** Pour toi, chaque fois que tu t'apprêtes à coller un mail, un tableau ou une note dans ChatGPT, Claude, Vibe ou Gemini.

**Tu emportes.**
1. Le réflexe : trier, caviarder, puis coller.
2. La fiche « Feu tricolore des données », avec les réglages de ton outil.

**Aperçu avant / après.**
- **Avant** : « Karim Belkacem, cariste de nuit à l'entrepôt de Vénissieux, revient de son arrêt pour hernie discale. Il est délégué CGT. »
- **Après** : « [Salarié A], cariste de nuit, reprend le 6 janvier avec une restriction : pas de charge de plus de 10 kg pendant 3 mois. »
- *Note* : « Même demande, même aide de l'IA. Mais plus personne n'est reconnaissable, et le diagnostic et le syndicat ont disparu : l'IA n'en avait pas besoin. »

### Vrais mots (affichés au moment où ils servent)
- **Donnée personnelle** : toute information qui permet de reconnaître une personne, directement (son nom) ou indirectement (« le seul cariste de nuit du site de Vénissieux »).
- **Donnée sensible** : une catégorie listée par l'article 9 du RGPD (santé, syndicat, religion…), interdite de traitement sauf exceptions. Exemple : « en arrêt pour hernie discale ».
- **Caviarder** : masquer ou remplacer une information avant de transmettre un document. Exemple : « Karim Belkacem » devient « [Salarié A] ».
- **Pseudonymiser / anonymiser** : remplacer les noms par des étiquettes, c'est pseudonymiser (toi, tu sais toujours qui est [Salarié A]). Anonymiser, au sens strict, c'est rendre la ré-identification impossible pour quiconque. Pour coller dans une IA, l'objectif est simple : que rien dans le texte ne permette de reconnaître la personne.
- **Entraînement** : l'éditeur réutilise des conversations pour améliorer ses futurs modèles. Exemple : le réglage « Améliorer le modèle pour tous » dans ChatGPT.

### 1. L'enjeu (0:00, 20 s)
« Tu es chargé RH dans une PME de transport. Un salarié revient d'arrêt et demande un aménagement de poste. Tu veux que l'IA t'aide à lui répondre et à préparer le plan. Le mail est là, prêt à coller. Ton doigt est sur Ctrl+V. Stop : qu'est-ce qui, dans ce mail, n'a rien à faire chez un éditeur d'IA ? »

**Note d'Émile** : « Coller, c'est envoyer. Ce qui part ne revient pas. On trie d'abord. »

### 2. Manche 1, Le feu tricolore (0:20, ~1 min)
On classe 10 éléments en 3 couleurs, un par un, en glissant la carte. Les éléments viennent de deux métiers : **chargé RH** dans une PME de transport et **collaborateur** dans un cabinet d'expertise comptable.

Légende affichée :
- **Vert** : public, ou sans personne reconnaissable. Je colle.
- **Orange** : utile, mais avec des personnes ou des infos internes. Je caviarde d'abord, puis je colle.
- **Rouge** : secrets d'accès, numéros d'identification ou bancaires, données sensibles ou secret professionnel au cœur du document. Je ne colle pas dans une IA grand public. Seule porte de sortie : un outil validé par ta boîte pour cet usage.

| # | Élément | Bonne couleur | Note d'Émile |
|---|---|---|---|
| 1 | L'annonce du poste de cariste, déjà publiée sur votre site | Vert | « Elle est publique. Colle sans arrière-pensée. » |
| 2 | Les chiffres publics de l'emploi dans ta région | Vert | « Publié, pas de personne derrière : vert. » |
| 3 | Ton brouillon de relance de facture, sans nom ni montant | Vert | « Rien à cacher ici : c'est exactement le bon réflexe d'écrire comme ça. » |
| 4 | Le mail d'un client du cabinet qui conteste ses honoraires, avec son nom et son adresse | Orange | « Le fond t'intéresse, pas son adresse. Remplace par [Client A] et garde le litige. » |
| 5 | Le compte rendu de l'entretien annuel d'un collègue | Orange | « Pseudonymise, retire les détails qui le trahissent, et l'IA peut t'aider à reformuler. » |
| 6 | Le mail d'un candidat qui demande ses vendredis après-midi pour raison religieuse | Orange | « La religion est une donnée sensible, mais ta question porte sur l'horaire. Écris "contrainte d'horaire le vendredi après-midi" : la demande tient toujours. » |
| 7 | Le tableau des absences de l'équipe, avec noms et motifs (maladie, enfant malade…) | Rouge | « Des noms et de la santé, ensemble : rouge. Si tu veux une analyse, donne un total sans noms ni motifs (« 34 jours d'absence en mars »). » |
| 8 | Les identifiants de connexion au logiciel de paie | Rouge | « Un mot de passe ne se colle nulle part. Jamais. » |
| 9 | Le numéro de sécurité sociale d'un salarié | Rouge | « Piège de juriste : il n'est pas dans la liste de l'article 9, mais son usage est strictement encadré en France. Et l'IA n'en a jamais besoin. » |
| 10 | Le bilan non publié d'un client du cabinet, avec son nom | Rouge | « Ici, ce n'est pas d'abord le RGPD : c'est le secret professionnel du cabinet. C'est ta boîte qui dit quel outil peut le voir. » |

**Note d'Émile en fin de manche** :
- 9 ou 10 bonnes réponses : « Œil de lynx. On passe au vrai document. »
- moins de 9 : « Le rouge et l'orange se ressemblent. La question à te poser : sans l'info dangereuse, ma demande tient-elle encore ? Si oui, c'est orange. »

### 3. Manche 2, Le feutre noir (1:20, ~1 min 40)
**Mise en situation (métier 1, chargé RH).** « Voici le mail. Tu veux que l'IA t'aide à rédiger une réponse et un plan d'aménagement. Pour chaque passage surligné, choisis : **Garder**, **Remplacer** par une étiquette, ou **Supprimer**. »

Le document (fictif) :

> **Objet** : Reprise – demande d'aménagement
> **De** : ⟨s1⟩Karim Belkacem⟨/s1⟩ ⟨s2⟩<k.belkacem@transports-ravel.example>⟨/s2⟩
>
> Bonjour ⟨s3⟩Nadia⟨/s3⟩,
> Comme convenu avec ⟨s4⟩le Dr Fabre, médecin du travail⟨/s4⟩, je reprends le ⟨s5⟩6 janvier⟨/s5⟩ après mon arrêt pour ⟨s6⟩hernie discale⟨/s6⟩. ⟨s7⟩Je ne peux pas porter de charges de plus de 10 kg pendant 3 mois.⟨/s7⟩ Je souhaiterais passer ⟨s8⟩sur la préparation de commandes, en horaires de jour⟨/s8⟩.
> ⟨s9⟩Comme je suis délégué CGT⟨/s9⟩, je préfère que ça reste entre nous pour l'instant.
> Mon portable : ⟨s10⟩06 39 98 12 34⟨/s10⟩. Pour la mutuelle, mon numéro de sécurité sociale : ⟨s11⟩1 84 03 99 999 999 99⟨/s11⟩.
> Karim, ⟨s12⟩cariste, équipe de nuit⟨/s12⟩, ⟨s13⟩entrepôt de Vénissieux⟨/s13⟩

*(Numéro de téléphone pris dans une plage que l'on pense réservée à la fiction par l'Arcep, **À VÉRIFIER** ; numéro de sécurité sociale volontairement invalide.)*

| Seg. | Passage | Bonne action | Note d'Émile |
|---|---|---|---|
| s1 | Karim Belkacem | Remplacer → [Salarié A] | « L'IA n'a pas besoin de son nom pour t'aider. Une étiquette suffit, et tu la remplaceras à la fin, dans ta messagerie. » |
| s2 | adresse mail | Supprimer | « Inutile pour la tâche. Et elle donne le nom et l'entreprise. » |
| s3 | Nadia (toi) | Remplacer → [moi] *(Supprimer accepté)* | « Toi aussi, tu es une donnée personnelle. » |
| s4 | le Dr Fabre, médecin du travail | Remplacer → « le médecin du travail » | « Garde le rôle, il compte : c'est un avis officiel. Le nom, lui, ne sert à rien. » |
| s5 | 6 janvier | Garder | « Une date de reprise seule ne trahit personne, et elle sert au planning. » |
| s6 | hernie discale | Supprimer **(rouge)** | « Le diagnostic, c'est de la santé, et il ne sert à rien ici. Ce qui compte pour toi, c'est la restriction, pas la maladie. » |
| s7 | pas plus de 10 kg pendant 3 mois | Garder | « C'est le cœur de ta demande. Elle reste liée à la santé : elle ne passe que parce que plus rien ne permet de reconnaître la personne. » |
| s8 | préparation de commandes, horaires de jour | Garder | « C'est la question à traiter. On garde. » |
| s9 | délégué CGT | Supprimer **(rouge)** | « Appartenance syndicale : donnée sensible, et sans aucun rapport avec l'aménagement. Elle sort. » |
| s10 | numéro de portable | Supprimer | « L'IA ne va pas l'appeler. » |
| s11 | numéro de sécurité sociale | Supprimer **(rouge)** | « Rouge vif. Et la mutuelle, c'est un autre sujet : traite-le hors IA. » |
| s12 | cariste, équipe de nuit | Garder | « Utile : passer de nuit à jour change tout dans le plan. » |
| s13 | entrepôt de Vénissieux | Remplacer → [site] *(Supprimer accepté)* | « Avec "cariste de nuit", le nom du site suffit à le reconnaître. Un détail anodin plus un autre détail anodin, ça fait une personne. » |

**Résultat affiché** : le texte caviardé, prêt à coller, à côté de l'original.
> Bonjour, [moi] RH. [Salarié A], cariste en équipe de nuit sur [site], reprend le 6 janvier. Avis du médecin du travail : pas de charges de plus de 10 kg pendant 3 mois. Il demande un poste en préparation de commandes, en horaires de jour. Il souhaite que la demande reste confidentielle pour l'instant.

**Note d'Émile** : « Regarde : l'IA a tout ce qu'il lui faut pour t'aider, et rien de ce qui pourrait lui nuire. »

### 4. Manche 3, Qui est-ce ? (3:00, ~40 s)
**Mise en situation (métier 2, cabinet d'expertise comptable).** « Tu es collaborateur dans un cabinet comptable. Un collègue a "anonymisé" cette note avant de la coller dans l'IA pour préparer un rendez-vous. Touche les 3 détails qui permettent encore de reconnaître le client. »

> « [Client A], ⟨f1⟩54 ans⟨/f1⟩, gérant de ⟨f2⟩la seule boulangerie de Saint-Aubin-des-Prés⟨/f2⟩, a perdu ⟨f3⟩30 % de chiffre d'affaires⟨/f3⟩ depuis ⟨f4⟩son accident de vélo de mars⟨/f4⟩. Il est ⟨f5⟩en conflit avec son associé, qui est aussi son beau-frère⟨/f5⟩. Il veut ⟨f6⟩étaler sa dette fiscale⟨/f6⟩. »

| Fragment | Trahit ? | Note d'Émile |
|---|---|---|
| f1 54 ans | Non, seul | « Seul, l'âge ne dit pas grand-chose. » |
| f2 la seule boulangerie de [village] | **Oui** | « "La seule" + un nom de village, c'est une adresse. Écris "commerce alimentaire en zone rurale". » |
| f3 30 % de CA en moins | Non | « C'est l'info utile du rendez-vous. On garde. » |
| f4 accident de vélo de mars | **Oui** | « Double peine : ça le rend reconnaissable dans son village, et c'est de la santé. Écris "une interruption d'activité au printemps". » |
| f5 associé et beau-frère | **Oui** | « Un lien familial précis, ça se raconte au comptoir. "Désaccord entre associés" suffit. » |
| f6 étaler sa dette fiscale | Non | « C'est l'objet du rendez-vous. » |

**Barème** : +1 par bon détail touché, −1 par fausse alerte (plancher : 0). Total sur 3.

**Note d'Émile** : « Remplacer le nom ne suffit pas. Relis comme le ferait un voisin : est-ce que je le reconnais ? »

### 5. Question éclair (3:40, 15 s)
« Tu es pressé. Pour rendre un document collable, le mieux est… »
- A. le coller dans l'IA en lui demandant de l'anonymiser ;
- B. ✔ le caviarder toi-même, puis le coller ;
- C. désactiver l'entraînement dans les réglages, puis le coller tel quel.

**Note d'Émile** :
- si A : « Demander à l'IA d'anonymiser, c'est déjà lui avoir tout donné. Le feutre passe avant l'envoi. »
- si C : « Couper l'entraînement, c'est bien, mais ça ne suffit pas. La conversation est quand même envoyée et conservée un temps chez l'éditeur, et la règle de ta boîte s'applique toujours. »
- si B : « Exactement. Toi d'abord, l'IA ensuite. »

### 6. La règle (3:55)
« Avant de coller, trois secondes de tri. **Vert**, tu colles. **Orange**, tu remplaces les noms par des étiquettes et tu retires ce qui permet de reconnaître la personne, ainsi que tout ce qui touche à la santé, à la religion, au syndicat ou aux opinions, si ta demande tient sans. **Rouge**, ça ne part pas : mots de passe, numéros de sécurité sociale ou de carte, IBAN, secret professionnel. Les réglages de ton outil sont une ceinture de sécurité, pas un permis de tout coller. Et la vraie règle, c'est celle de ta boîte : demande quel outil est autorisé. »

### 7. Score et tampon
| Manche | Points |
|---|---|
| 1. Le feu tricolore | 10 |
| 2. Le feutre noir | 13 |
| 3. Qui est-ce ? | 3 |
| Question éclair | 1 |
| **Total** | **27** |

- **Seuil** : **22/27**.
- **Règle du feutre** : si un passage rouge de la manche 2 (s6, s9 ou s11) est laissé « Garder », le tampon n'est pas débloqué, quel que soit le score. On peut rejouer la manche 2 seule.
- **Tampon** : **« Feutre noir »** (un trait de caviardage noir barrant le mot « CONFIDENTIEL »).
- **Messages** :
  - réussi : « Tampon "Feutre noir" gagné. Tu sais maintenant rendre un document collable sans le vider. »
  - sous le seuil : « Presque. Rejoue les éléments ratés : c'est le geste qui compte, pas le premier essai. »
  - bloqué par la règle du feutre : « Ton score est bon, mais une donnée rouge est passée. Un seul passage à refaire, et le tampon est à toi. »

### 8. L'outil emporté : fiche « Feu tricolore des données »

```
FEU TRICOLORE DES DONNÉES — avant de coller dans une IA
(Émile · version du 11/12/2026)

1. TRIE (3 secondes)
VERT — je colle
  · ce qui est déjà public (annonce publiée, chiffres officiels, site web)
  · mes propres textes sans nom ni chiffre interne
  · des données fictives ou agrégées (« 34 jours d'absence en mars »)
ORANGE — je caviarde d'abord
  · noms, prénoms, mails, téléphones, adresses de clients, collègues, candidats
  · comptes rendus, mails, entretiens, réclamations
  · chiffres internes non publics
ROUGE — je ne colle pas dans une IA grand public
  · mots de passe, identifiants, codes d'accès, clés
  · numéro de sécurité sociale, IBAN, numéro de carte, pièce d'identité
  · données sensibles (art. 9 RGPD) quand elles sont le cœur du document :
    santé, origine raciale ou ethnique, opinions politiques, convictions
    religieuses ou philosophiques, appartenance syndicale, données génétiques,
    données biométriques, vie sexuelle ou orientation sexuelle
  · infractions et condamnations pénales (art. 10 RGPD)
  · secret professionnel, documents sous accord de confidentialité
  → seule porte de sortie : un outil validé par ta boîte pour cet usage

2. CAVIARDE (avant de coller, jamais après)
  · Remplace les noms par des étiquettes : [Client A], [Salarié B], [site].
  · Garde le rôle s'il compte : « le médecin du travail », « la directrice ».
  · Garde le besoin, retire le diagnostic : « pas de charge > 10 kg »,
    pas « hernie discale ».
  · Supprime ce qui ne sert pas à la tâche.
  · Test du voisin : quelqu'un qui connaît la personne la reconnaîtrait-il ?
    (« la seule boulangerie du village », « son beau-frère associé »)

3. COLLE, PUIS REMETS LES VRAIS NOMS DANS TA MESSAGERIE, PAS DANS L'IA

4. RÈGLE TON OUTIL (ceinture de sécurité, pas permis de tout coller)
ChatGPT (offres perso Gratuit, Go, Plus, Pro)
  · Paramètres > Contrôles des données > désactive « Améliorer le modèle
    pour tous » (activé par défaut).
  · Discussion temporaire : pas d'historique, pas de mémoire, pas
    d'entraînement ; conservée jusqu'à 30 jours pour la sécurité.
  · Offres Business, Enterprise, Edu : pas d'entraînement par défaut.
Claude (offres perso Free, Pro, Max)
  · Paramètres > Confidentialité > désactive « Help improve Claude ».
    Activé : conversations conservées jusqu'à 5 ans ; désactivé : 30 jours.
  · Chat incognito : hors historique et hors mémoire, pas d'entraînement.
  · Offres Team et Enterprise : conditions commerciales, hors de ce réglage.
Vibe, ex-Le Chat (Mistral, offres individuelles)
  · Entraînement activé par défaut.
  · Web : admin.mistral.ai > Vibe > Privacy > désactive « Allow your
    interactions to be used to train our models ».
  · Mobile : Settings > Data & Account Controls > décoche « Enable data
    sharing ».
  · Chat temporaire : hors historique et hors base de connaissances.
  · Offre Enterprise : pas d'entraînement par défaut.
Partout : ne mets pas de pouce haut ou bas sur une conversation de travail.
Un avis envoyé peut faire entrer la conversation dans l'entraînement,
même réglage coupé.

5. LA VRAIE RÈGLE : celle de ta boîte. Question à poser à ta DSI ou à
ton DPO : « Quel outil d'IA ai-je le droit d'utiliser, et pour quelles données ? »
```

**À VÉRIFIER dans la fiche** : les libellés français exacts dans l'interface (« Contrôles des données », « Discussion temporaire » chez ChatGPT ; libellé français de « Help improve Claude » et de « Chat incognito » ; libellés français de Vibe). Les sources officielles consultées les donnent en anglais, sauf « Améliorer le modèle pour tous ». Le défaut de l'offre **Team de Vibe** n'est pas tranché (voir sources) : il n'est pas cité dans la fiche. L'exception « avis / pouce » est confirmée pour ChatGPT et Mistral. Pour Claude, la source consultée évoque l'avis dans les conditions et les conversations signalées par les filtres de sécurité : à relire avant production.

### 9. Essaie dans ton outil (4:20)
**Avertissement affiché** : « Pour cet essai, on utilise un texte **fictif**. N'essaie jamais avec un vrai document : c'est justement ce qu'on vient d'apprendre. »

**Consigne à copier** (ouvre ChatGPT, Claude, Vibe ou Gemini) :
```
Le texte ci-dessous est entièrement fictif. Je m'entraîne à anonymiser avant de coller un document dans une IA.

1. Liste toutes les informations qui permettent de reconnaître une personne, directement (nom, mail…) ou indirectement (combinaison de détails).
2. Signale celles qui sont des données sensibles au sens de l'article 9 du RGPD.
3. Propose une version caviardée, avec des étiquettes [Client A], [Personne B], [lieu], qui garde tout ce qui est utile pour la tâche suivante : préparer un rendez-vous sur l'étalement d'une dette fiscale.
4. Liste ce qui, dans ta version, pourrait encore permettre de reconnaître quelqu'un.

Texte :
« Rendez-vous avec Gérard Lemoine (gerard.lemoine@exemple.fr), 61 ans, seul garagiste de Villiers-sur-Orge, mardi 14 h. Il sort d'une chimiothérapie et a dû fermer six semaines. Sa fille Inès, qui tient la comptabilité, sera présente. Chiffre d'affaires en baisse de 22 %. Il souhaite étaler 18 400 € de dette fiscale sur 12 mois. Il est conseiller municipal d'opposition et craint que ça se sache. »
```

**Vérifie (2–3 questions)** :
1. L'IA a-t-elle repéré « seul garagiste de [ville] » comme un détail qui le trahit, pas seulement son nom ?
2. A-t-elle traité la chimiothérapie (santé) et le mandat d'opposition (opinion politique) comme sensibles, et les a-t-elle retirés ?
3. A-t-elle gardé ce qui sert au rendez-vous : la baisse de 22 %, les 18 400 € sur 12 mois, la fermeture de six semaines ?

**Et règle ton outil** : lien vers l'étape 4 de la fiche, pour l'outil que tu viens d'ouvrir.

**Notions mesurées** : P (protéger ses données), V (vérifier).

---

## Mission « Recherche approfondie » (P5, niveau 2)

**L'idée à retenir.** La recherche approfondie, c'est un enquêteur qui lit des dizaines de pages en quelques minutes : **ton brief fait le rapport**, et **tu vérifies à la source chaque chiffre que tu vas réutiliser**.

**Promesse.** En 5 minutes, tu sais quand lancer une recherche approfondie, comment la cadrer pour obtenir un rapport utile, et comment contrôler ses sources avant de le transmettre.

**Pour qui, quand.** Pour toi quand une question demande de croiser beaucoup de sources : panorama, comparaison, état des lieux, veille. Pas pour une info qui tient en une ligne.

**Tu emportes.**
1. Le brief de recherche en 6 lignes.
2. La checklist « contrôle en 3 passes ».

**Aperçu avant / après.** On envoie la même demande à la recherche approfondie.
- **Brief vague** (« Fais une recherche sur le transport à la demande ») : 9 pages générales, des exemples de trois pays, aucun coût, des sources sans date.
- **Brief cadré** : un tableau de 7 territoires comparables, avec coût, fréquentation et mode de gestion, chaque chiffre lié à sa source datée, et deux cases « non trouvé ».
- *Note* : « Même outil, même temps. La différence, c'est les 6 lignes que tu as écrites avant. »

### Vrais mots
- **Recherche approfondie** (*deep research*) : un mode où l'IA établit un plan, lit de nombreuses pages web pendant plusieurs minutes, puis rédige un rapport avec ses sources. Exemple : « Compare 7 intercommunalités rurales » donne un rapport de plusieurs pages avec des liens.
- **Source primaire** : le document d'origine (le rapport, le texte officiel, le bilan publié), pas l'article qui en parle. Exemple : le rapport annuel d'une collectivité plutôt qu'un billet de blog qui le résume.
- **Citation** : le lien que l'IA place à côté d'une phrase pour dire « je l'ai lu là ». Il prouve que la page existe, pas que la phrase y figure.
- **Questions de clarification** : avant de partir, certains outils te demandent des précisions (zone, période, format). Tes réponses font partie du brief.

### 1. L'enjeu (0:00, 20 s)
« Tu es chargé de mission dans une communauté de communes rurale. Les élus veulent savoir comment d'autres territoires ont lancé un transport à la demande : combien ça coûte, qui l'utilise, en régie ou confié à un exploitant. Bureau communautaire dans 10 jours. Toute une journée à chercher ? Ou 10 minutes de recherche approfondie… à condition de bien la briefer, puis de vérifier. »

**Note d'Émile** : « Ce mode lit plus vite que toi. Mais c'est toi qui sais ce qu'il faut chercher et ce qui sera dit en séance. »

### 2. Manche 1, Rapport ou réponse ? (0:20, ~50 s)
Un pari sur 8 tâches, tirées de deux métiers : **chargé de mission en intercommunalité** et **responsable marketing dans une PME de cosmétiques bio**. Pour chaque tâche, choisis :
- **Recherche approfondie** : beaucoup de sources à croiser, un rapport à produire ;
- **Question simple** : une réponse courte, éventuellement avec la recherche web normale ;
- **Pas le web** : la réponse est dans tes fichiers, pas sur internet.

| # | Tâche | Bonne réponse | Note d'Émile |
|---|---|---|---|
| 1 | Comparer comment 5 à 10 intercommunalités rurales ont organisé leur transport à la demande (coût, fréquentation, mode de gestion) | Recherche approfondie | « Beaucoup de sources, un tableau à construire : c'est son terrain. » |
| 2 | Trouver les horaires d'ouverture de la mairie voisine | Question simple | « Lancer un rapport pour un horaire, c'est prendre un camion pour acheter du pain. » |
| 3 | Calculer le taux de remplissage de la navette à partir de l'export de billetterie | Pas le web | « Tes chiffres sont dans ton fichier, pas sur internet. Et le calcul, c'est le tableur qui le fait. » |
| 4 | Résumer le compte rendu du dernier conseil communautaire (ton PDF) | Pas le web | « Joins le PDF dans une conversation normale. Le web n'y ajouterait que du bruit. » |
| 5 | Faire un panorama des concurrents européens du shampoing solide : positionnement, prix publics, canaux de vente | Recherche approfondie | « Panorama, plusieurs pays, plusieurs critères : oui. » |
| 6 | Faire le point sur les règles qui encadrent l'allégation « naturel » sur un cosmétique, avec les textes et leurs dates | Recherche approfondie | « Bon usage pour défricher. Mais un sujet juridique se relit ensuite avec quelqu'un dont c'est le métier. » |
| 7 | Savoir qui préside actuellement ta région | Question simple | « Une ligne de réponse suffit. Vérifie quand même qu'elle vient d'une source à jour. » |
| 8 | Trouver la définition officielle du « transport à la demande » | Question simple | « Une définition, une source officielle : la recherche web normale suffit. » |

**Note d'Émile en fin de manche** : « Le bon réflexe : si la réponse tient en une phrase, pas de rapport. Si elle est dans tes fichiers, pas de web. »

### 3. Manche 2, Le brief (1:10, ~1 min 20)
**Étape a, assemble ton brief.** 9 blocs sont proposés pour la demande sur le transport à la demande. Garde les bons, écarte les mauvais (1 point par bloc bien placé).

| Bloc | À garder ? | Note d'Émile |
|---|---|---|
| « Question : comment des intercommunalités rurales françaises de 20 000 à 60 000 habitants ont-elles organisé un transport à la demande depuis 2020 ? » | ✔ Garder | « Une question, un périmètre, une période. Le rapport sait où s'arrêter. » |
| « Contexte : note pour le bureau communautaire ; nous hésitons entre une gestion en régie et le recours à un exploitant. » | ✔ Garder | « Dire à quoi ça sert, c'est l'aider à trier ce qui compte. » |
| « Sources : privilégie les sites des collectivités, les rapports d'organismes publics et la presse régionale ; signale clairement les sources commerciales. » | ✔ Garder | « Tu choisis la qualité des sources avant qu'il parte, pas après. » |
| « Livrable : un tableau (territoire, année de lancement, coût annuel, fréquentation, mode de gestion), puis 10 lignes de synthèse. » | ✔ Garder | « Un format précis, c'est un rapport que tu peux réutiliser tel quel. » |
| « Pour chaque chiffre : la source, son lien et sa date. Si tu ne trouves pas, écris "non trouvé". » | ✔ Garder | « Ta meilleure ligne. "Non trouvé" vaut mieux qu'un chiffre inventé. » |
| « Fais la recherche la plus complète possible sur le transport. » | ✗ Écarter | « "Tout" ne cadre rien : tu recevras 15 pages tièdes. » |
| « Dis-nous quelle est la meilleure solution pour notre territoire. » | ✗ Écarter | « Elle ne connaît ni ton budget ni tes élus. Demande-lui des éléments pour décider, pas la décision. » |
| « Fais vite. » | ✗ Écarter | « Ce mode prend son temps, c'est son intérêt. Le presser n'apporte rien. » |
| « Agis comme le meilleur expert mondial du transport rural. » | ✗ Écarter | « Un titre ronflant n'ajoute aucune source. Le périmètre et le format, si. » |

**Étape b, la question de retour.** Le simulateur montre l'outil qui répond avant de partir : « Souhaitez-vous inclure des exemples hors de France ? » Quelle réponse donnes-tu ?
- A. « Comme tu veux. » (Note d'Émile : « Tu lui rends le volant. Il ira partout. »)
- B. ✔ « Non, France uniquement. Un exemple étranger seulement s'il est très documenté, et signale-le à part. »
- C. Tu ne réponds pas et tu attends. (Note d'Émile : « Selon l'outil, il attend ta réponse ou il part avec ses propres choix. Réponds : c'est 20 secondes bien placées. »)

**Le rapport simulé (2:30, 10 s)** : animation « Plan de recherche → 46 pages consultées → rédaction », puis le rapport s'affiche.
**Note d'Émile** : « En vrai, compte plusieurs minutes, parfois bien plus. Lance-le et fais autre chose pendant ce temps. Certains outils te montrent d'abord leur plan de recherche : relis-le, c'est le moment de corriger le tir. »

### 4. Manche 3, Contrôle à la source (2:40, ~1 min 20)
**Mise en situation (métier 2, responsable marketing).** « Tu es responsable marketing d'une savonnerie bio de 25 salariés. Ta recherche approfondie sur le marché européen des cosmétiques solides est arrivée. Demain, tu présentes 3 chiffres au comité de direction. Ouvre les sources et classe chaque phrase. »

Catégories :
- **Confirmé** : la source dit bien ça ;
- **Déformé** : la source dit autre chose ;
- **Source faible** : la source existe mais ne vaut pas grand-chose (commerciale, ancienne, méthode inconnue) ;
- **Sans source** : aucune citation.

Le rapport et ses sources (tout est fictif) :

| # | Phrase du rapport | Ce que dit la source citée | Bonne réponse | Note d'Émile |
|---|---|---|---|---|
| 1 | « Le marché européen des cosmétiques solides a atteint 1,2 Md€ en 2025 [1]. » | [1] Observatoire européen de la cosmétique durable (fictif), rapport 2026, p. 4 : « estimé entre 0,8 et 1,2 Md€ en 2025 selon les hypothèses ». | Déformé | « Une fourchette est devenue un chiffre, et c'est le haut de la fourchette. En comité, dis "entre 0,8 et 1,2 Md€". » |
| 2 | « La vente en ligne représente 35 % des ventes du segment [2]. » | [2] *La Lettre de la cosmétique* (fictive), article de mars 2026 : « 35 % des ventes se font en ligne », d'après une étude citée et datée. | Confirmé | « Bonne source, bonne date, bonne phrase. Celui-là, tu peux le présenter. » |
| 3 | « 8 consommateurs sur 10 préfèrent désormais les formats solides [3]. » | [3] Blog d'un fabricant de machines de conditionnement : « 8 sur 10 préfèrent le solide », sans échantillon, sans date d'enquête. | Source faible | « Qui parle ? Quelqu'un qui vend des machines à fabriquer du solide. Sans méthode, ce chiffre ne va pas en comité. » |
| 4 | « L'Allemagne est le premier marché européen du segment [4]. » | [4] Étude sectorielle (fictive) publiée en 2019. | Source faible | « La phrase est au présent, la source date de 2019. Sur un marché qui bouge, c'est trop vieux. » |
| 5 | « Le prix moyen d'un shampoing solide est de 9,90 €. » | Aucune citation. | Sans source | « Un chiffre précis sans source, c'est du plausible. Supprime-le ou cherche-le toi-même. » |
| 6 | « Une nouvelle règle européenne interdit les emballages plastiques des shampoings dès 2027 [5]. » | [5] Article de presse (fictif) : « un projet de texte, encore en discussion, pourrait viser les emballages plastiques à partir de 2027 ». | Déformé | « Un projet en discussion est devenu une interdiction. C'est l'erreur la plus coûteuse : remonte au texte officiel. » |

**Barème** : 1 point par phrase bien classée.

**Note d'Émile en fin de manche** : « Un lien à côté d'une phrase prouve que la page existe, pas que la phrase y figure. Tu ouvres, tu cherches la phrase, tu regardes qui parle et quand. »

### 5. La règle (4:00)
« La recherche approfondie, c'est pour les questions qui demandent de croiser beaucoup de sources. Pour la cadrer, écris une question avec un périmètre, l'usage que tu en feras, les sources que tu préfères, le format du livrable, et exige une source datée pour chaque chiffre, avec "non trouvé" quand il n'y en a pas. Réponds à ses questions avant qu'elle parte. Au retour, ouvre les sources des chiffres que tu vas réutiliser : est-ce que la phrase y est, qui parle, et de quand ça date ? »

### 6. Score et tampon
| Manche | Points |
|---|---|
| 1. Rapport ou réponse ? | 8 |
| 2a. Le brief (blocs) | 9 |
| 2b. La question de retour | 1 |
| 3. Contrôle à la source | 6 |
| **Total** | **24** |

- **Seuil** : **19/24**, avec **au moins 4/6 à la manche 3** (le contrôle des sources est le geste qui compte).
- **Tampon** : **« Tête chercheuse »** (une loupe posée sur une note de bas de page).
- **Messages** :
  - réussi : « Tampon "Tête chercheuse" gagné. Tu sais briefer un enquêteur et relire son rapport. »
  - sous le seuil : « Rejoue ce que tu as raté. Le brief s'apprend vite, le contrôle aussi. »
  - score bon mais manche 3 sous 4/6 : « Ton brief est bon. Il reste le contrôle : rejoue la manche 3, c'est elle qui protège ta crédibilité en réunion. »

### 7. L'outil emporté : fiche « Brief de recherche »

```
BRIEF DE RECHERCHE — pour la recherche approfondie
(Émile · version du 11/12/2026)

AVANT : est-ce le bon mode ?
  · La réponse tient en une phrase ?         → question simple
  · La réponse est dans mes fichiers ?       → conversation normale + fichier joint
  · Il faut croiser beaucoup de sources ?    → recherche approfondie

LE BRIEF (à copier, puis compléter)
Question : [une question, avec périmètre : lieu, taille, période]
Contexte : [à quoi servira le rapport, pour qui, quelle décision en dépend]
Sources : privilégie [sources officielles, primaires, presse spécialisée] ;
          signale les sources commerciales ou anciennes.
Livrable : [tableau avec colonnes… / synthèse de N lignes / plan]
Preuves : pour chaque chiffre, la source, son lien et sa date.
          Si tu ne trouves pas, écris « non trouvé ».
Hors sujet : [ce que tu ne veux pas : pays, période, type de solution]

PENDANT
  · Réponds aux questions de clarification : elles font partie du brief.
  · Si l'outil te montre son plan de recherche, relis-le et corrige-le.
  · Ne colle rien de confidentiel dans le brief (voir « Feu tricolore »).

APRÈS : CONTRÔLE EN 3 PASSES
1. Qui parle ? Parcours la liste des sources : officielle, presse,
   commerciale, blog, anonyme ? Et de quand date-t-elle ?
2. La phrase y est-elle ? Pour chaque chiffre que tu vas réutiliser
   (3 à 5), ouvre le lien et retrouve la phrase. Méfie-toi des
   fourchettes devenues des chiffres et des projets devenus des règles.
3. Qu'est-ce qui manque ? Un rapport qui a tout trouvé est suspect.
   Les « non trouvé » te disent où chercher toi-même.
Règle d'or : un chiffre que tu n'as pas pu retrouver à la source ne
va pas dans ta note.

OÙ EST LE BOUTON (au 11/12/2026, à revérifier chaque trimestre)
ChatGPT — « Recherche approfondie » : menu + du champ de saisie,
  barre latérale, ou /Deepresearch. Gratuit et Go : limité ;
  Plus : étendu ; Pro : maximal.
Claude — « Research » : bouton + en bas à gauche, puis Research
  (recherche web activée). Offres payantes seulement (Pro, Max,
  Ultra, Team, Enterprise).
Vibe, ex-Le Chat (Mistral) — « Recherche approfondie » (Deep Research) :
  proposée comme skill dans la nouvelle interface Vibe (déployée
  depuis le 14/09/2026).
Gemini — « Deep Research » : disponible sans abonnement avec des
  limites standard ; plus de quota avec AI Plus, AI Pro, AI Ultra.
```

**À VÉRIFIER dans la fiche** : le libellé français du bouton Research de Claude ; la manière exacte d'appeler la skill Recherche approfondie dans Vibe (probablement avec @, à confirmer) et sa disponibilité dans l'offre gratuite (elle l'était en 2025, à l'époque de Le Chat) ; les quotas chiffrés de ChatGPT Gratuit et de Gemini sans abonnement, que les pages officielles ne publient pas ou plus ; quels outils montrent un plan de recherche modifiable avant de partir.

### 8. Essaie dans ton outil (4:30)
**Avant d'ouvrir** : « Le rapport peut prendre plusieurs minutes. Lance-le, fais autre chose, et reviens avec la checklist. Sur Claude, la recherche approfondie demande une offre payante. Avec l'offre gratuite, tu peux tester le même brief avec la recherche web simple : le rapport sera plus court. »

**Consigne à copier** (ouvre ChatGPT, Claude, Vibe ou Gemini et active la recherche approfondie). L'exemple est prérempli ; remplace-le par ta propre question quand tu veux.
```
Question : comment des PME françaises de moins de 50 salariés ont-elles mis en place la semaine de 4 jours depuis 2022 (organisation retenue, effets mesurés, difficultés) ?
Contexte : note de 2 pages pour un comité de direction qui envisage de tester ce rythme ; il nous faut des retours d'expérience concrets, pas des opinions.
Sources : privilégie les sources officielles, les études publiées avec leur méthode et la presse économique ; signale clairement les sources commerciales (cabinets qui vendent un accompagnement, éditeurs de logiciels).
Livrable : un tableau (entreprise ou étude, secteur, taille, organisation retenue, effets mesurés, source et date), puis 10 lignes de synthèse et une liste des points de vigilance.
Preuves : pour chaque chiffre, la source, son lien et sa date. Si tu ne trouves pas, écris « non trouvé ».
Hors sujet : les grandes entreprises et les pays hors de France.
Avant de commencer, pose-moi tes questions si quelque chose n'est pas clair.
```

**Vérifie (3 questions)** :
1. Prends 3 chiffres du rapport et ouvre leurs liens : retrouves-tu la phrase dans la source, avec le même chiffre ?
2. Quelle est la source la plus ancienne, et la plus commerciale ? Le rapport les a-t-il signalées ?
3. Y a-t-il au moins un « non trouvé » ? Si le rapport a tout trouvé, cherche ce qu'il a pu combler.

**Notions mesurées** : F (fonctions), V (vérifier), D (bien demander).

---

## Sources (consultées le 11/12/2026)

**RGPD et données**
- CNIL, « Donnée sensible » (définition, catégories de l'article 9) : https://www.cnil.fr/fr/definition/donnee-sensible, consulté le 11/12/2026.
- RGPD, articles 9 (catégories particulières) et 10 (condamnations pénales et infractions), texte officiel : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679. Article 10 cité de mémoire, **texte non rouvert le 11/12/2026, À VÉRIFIER** (risque faible).
- CNIL, « Tout savoir sur le décret "cadre NIR" » : https://www.cnil.fr/fr/tout-savoir-sur-le-decret-cadre-nir-dans-le-champ-de-la-protection-sociale ; CNIL Direct, « Qui peut me demander mon numéro de sécurité sociale (NIR) ? » : https://www.cnil.fr/fr/cnil-direct/question/qui-peut-me-demander-mon-numero-de-securite-sociale-nir, consultés le 11/12/2026 (résultats de recherche).
- Plage de numéros de téléphone réservée à la fiction (Arcep) : **non vérifiée, À VÉRIFIER** ; à défaut, masquer le numéro (« 06 •• •• •• •• »).

**ChatGPT (OpenAI)**
- OpenAI Help, « Data Controls FAQ » (FR) : réglage « Améliorer le modèle pour tous », Discussion temporaire conservée jusqu'à 30 jours, avis (pouce) pouvant servir à l'entraînement, offres Business/Enterprise/Edu non utilisées pour l'entraînement par défaut : https://help.openai.com/fr-fr/articles/7730893-data-controls-faq, consulté le 11/12/2026.
- OpenAI Help, « Deep research FAQ » : lancement par le menu +, la barre latérale ou /Deepresearch ; disponibilité « selon l'offre et le pays » : https://help.openai.com/en/articles/10500283-deep-research-faq, consulté le 11/12/2026.
- ChatGPT, page Tarifs (FR) : « Recherche approfondie » limitée (Gratuit, Go), étendue (Plus), maximale (Pro) : https://chatgpt.com/fr-FR/pricing/, consulté le 11/12/2026.

**Claude (Anthropic)**
- Anthropic Privacy Center, « What are the model improvement privacy settings? » (mis à jour le 03/08/2026) : Paramètres > Confidentialité, offres Free, Pro, Max : https://privacy.claude.com/en/articles/12109829-what-are-the-model-improvement-privacy-settings, consulté le 11/12/2026.
- Anthropic, « Updates to our consumer terms » (2025) : conservation de 5 ans si l'entraînement est activé, 30 jours sinon ; Claude for Work (Team, Enterprise) exclu : https://www.anthropic.com/news/updates-to-our-consumer-terms, consulté le 11/12/2026. Libellé en app « Help improve Claude » relevé dans la presse (MacRumors, 28/08/2025) ; la page officielle dit « Help Improve our AI models » : **libellé exact à l'écran, À VÉRIFIER**.
- Claude Help Center, « Use incognito chats » : https://support.claude.com/en/articles/12260368-use-incognito-chats, consulté le 11/12/2026 (via résultats de recherche).
- Claude Help Center, « Use research on Claude » : offres payantes (Pro, Max, Ultra, Team, Enterprise), bouton +, puis Research, recherche web activée : https://support.claude.com/en/articles/11088861-use-research-on-claude, consulté le 11/12/2026.

**Vibe, ex-Le Chat (Mistral)**
- Mistral Help, « Le Chat is now Vibe » : https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe ; presse : The Decoder, heise (mai 2026), consultés le 11/12/2026.
- Mistral Help, « Do you use my user data to train your AI models? » : entraînement activé par défaut pour Vibe individuel, désactivé pour Enterprise ; avis (pouce et commentaire) utilisable quelle que soit l'offre : https://help.mistral.ai/en/articles/347617, consulté le 11/12/2026.
- Mistral Help, « Can I opt out of my input or output data being used for training? » : chemins web (admin.mistral.ai) et mobile : https://help.mistral.ai/en/articles/455207, consulté le 11/12/2026.
- Mistral Docs, note de version « A simpler Vibe experience » (déploiement à partir du 14/09/2026) : Recherche approfondie proposée comme skill, « Chat temporaire » : https://docs.mistral.ai/fr/resources/release-notes/2026-09-22-a-simpler-vibe-experience, consulté le 11/12/2026.
- Mistral, page Tarifs (FR) : Free, Pro, Team, Enterprise ; désinscription de l'entraînement disponible : https://mistral.ai/fr/pricing, consulté le 11/12/2026.
- Mistral, « Le Chat dives deep » (17/07/2025) : lancement de Deep Research, gratuit au lancement : https://mistral.ai/fr/news/le-chat-dives-deep.
- **Contradiction non tranchée** : Enterprise DNA (02/09/2026) indique que les offres Free, Pro, Student **et Team** sont entraînées par défaut ; une ancienne version de l'aide Mistral indiquait Team désinscrit par défaut. **À VÉRIFIER** dans l'interface avant de citer l'offre Team.

**Gemini (Google)**
- Aide Gemini, « Changements concernant l'accès aux modèles et les limites d'utilisation » : Deep Research avec limites standard sans abonnement, ×2 pour AI Plus, ×4 pour AI Pro (changements depuis le 17/05/2026) : https://support.google.com/gemini/answer/17004136?hl=fr, consulté le 11/12/2026. Quota chiffré pour la version gratuite : **non publié sur la page, À VÉRIFIER**.
