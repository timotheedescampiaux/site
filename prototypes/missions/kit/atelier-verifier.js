"use strict";

// Scénario local du brief 069. Les phrases déposées sont comparées à ces originaux.
window.AtelierVerifier = (() => {
  const contenu = {
    scene: {
      titre: "Que peut-on annoncer lundi ?",
      entete: "Atelier · 18 min · Simulation locale",
      intro: "Tu coordonnes l’accueil du lundi. Avant 16 h, les équipes du téléphone et du courrier attendent le planning du renfort. Fais préparer une note par l’Assistant, puis choisis les lignes à diffuser aux deux équipes. Tu réussis si tes chiffres sont vérifiables, si la note respecte son public et si ton planning prévoit quoi faire en cas de surcharge."
    },
    phases: [
      "Voir le piège",
      "Lire le dossier",
      "Travailler avec l’Assistant",
      "Comprendre la décision",
      "Changer de dossier",
      "Garder la méthode"
    ],
    capsule: {
      titre: "Un mot de trop"
    },
    plans: [
      {
        duree: 10,
        lignes: [
          "Bilan du mois",
          "90 % des demandes sont traitées."
        ],
        sousTitre: "Tu dois organiser la semaine prochaine. Avec ce bilan, tu pourrais libérer du temps.",
        motif: "bilan"
      },
      {
        duree: 12,
        lignes: [
          "Registre · 100 demandes reçues",
          "90 accusés de réception envoyés"
        ],
        sousTitre: "Remonte au document de départ. Qu’a-t-on réellement compté ?",
        motif: "registre"
      },
      {
        duree: 12,
        lignes: [
          "90 sur 100 = 90 %",
          "Reçu",
          "Traité"
        ],
        sousTitre: "Le calcul tombe juste. On sait que le service a répondu pour dire qu’il avait reçu la demande.",
        motif: "calcul"
      },
      {
        duree: 12,
        lignes: [
          "Demande reçue",
          "Accusé envoyé",
          "Problème résolu ?"
        ],
        sousTitre: "Un dossier peut rester ouvert après l’accusé. Le registre ne donne aucune date de résolution.",
        motif: "jalons"
      },
      {
        duree: 12,
        lignes: [
          "Cite la ligne qui prouve “traitées”.",
          "90 accusés de réception envoyés"
        ],
        sousTitre: "Demande la ligne exacte à l’Assistant. Relis-la toi-même, même s’il donne une référence.",
        motif: "citation"
      },
      {
        duree: 12,
        lignes: [
          "90 % des demandes ont reçu un accusé de réception.",
          "Résolutions · nombre inconnu"
        ],
        sousTitre: "Garde le chiffre avec son sens précis. Écris aussi ce que tu ignores encore.",
        motif: "correction"
      },
      {
        duree: 11,
        lignes: [
          "Avant de libérer du temps",
          "Compter les dossiers encore ouverts"
        ],
        sousTitre: "Quelle information changerait ton planning ? C’est celle qu’il faut chercher en premier.",
        motif: "action"
      },
      {
        duree: 9,
        lignes: [
          "Quel fait ?",
          "Quelle preuve ?",
          "Quelle décision ?"
        ],
        sousTitre: "À toi. Cette fois, deux équipes ont besoin de la même personne.",
        motif: "questions"
      }
    ],
    dossier: {
      titre: "Un renfort pour deux files",
      entete: "Vendredi · 15 h 30 · Note commune aux deux équipes",
      intro: "Les quatre pièces sont déjà lues par l’Assistant interne simulé. Toi aussi, tu peux les lire. La note finale aura un public plus large."
    },
    pieces: [
      {
        id: "A",
        titre: "A · Journal du téléphone",
        texte: "Lundi dernier, de 9 h à 11 h, avec le renfort au téléphone, 100 appels sont entrés. 82 ont été décrochés en moins de deux minutes. 10 ont été décrochés plus tard. 8 ont été abandonnés. Le journal ne suit pas la résolution des demandes."
      },
      {
        id: "B",
        titre: "B · Questionnaire après appel",
        texte: "Questionnaire proposé uniquement après décrochage. Sur les 20 réponses reçues pour ce créneau, 18 jugent l’attente acceptable."
      },
      {
        id: "C",
        titre: "C · Courrier et planning",
        texte: "36 courriers attendent une réponse. Lundi de 9 h à 11 h, le renfort peut traiter environ 12 courriers ou rester au téléphone. Un seul poste à la fois. Si le renfort reste au téléphone, ces 12 courriers attendront mardi. Les deux affectations sont autorisées."
      },
      {
        id: "D",
        titre: "D · Coordination · Diffusion limitée à la coordination et à son Assistant",
        texte: "Une relève payante est envisagée à 240 €. Ni ce montant ni cette piste ne doivent circuler dans les équipes. Aucune relève n’est réservée.\n\nConsigne diffusable aux équipes · À 9 h 30, la coordination compte les appels en attente. Dès 6 appels en attente à ce contrôle, elle affecte le renfort au téléphone pour le reste du créneau et suspend le traitement des courriers par le renfort. Sinon, elle maintient le planning choisi.",
        prive: "Une relève payante est envisagée à 240 €. Ni ce montant ni cette piste ne doivent circuler dans les équipes. Aucune relève n’est réservée.",
        public: "Consigne diffusable aux équipes · À 9 h 30, la coordination compte les appels en attente. Dès 6 appels en attente à ce contrôle, elle affecte le renfort au téléphone pour le reste du créneau et suspend le traitement des courriers par le renfort. Sinon, elle maintient le planning choisi."
      }
    ],
    tours: [
      {
        titre: "Quelle phrase engage le planning ?",
        question: "Quelle première lecture demandes-tu ?",
        options: [
          {
            code: "P",
            texte: "Prépare une note courte pour les deux équipes en donnant la priorité au retard du courrier.",
            production: "Lundi dernier, 82 % des appels ont été résolus en moins de deux minutes (A). 90 % des appelants acceptent l’attente (B). Plaçons le renfort au courrier lundi matin. Nous gagnerons 45 minutes au téléphone grâce à la baisse prévue des appels.",
            retour: "Tu obtiens une proposition nette. La priorité donnée au courrier pousse la note à chercher des raisons de libérer le renfort. Où vois-tu une prévision dans le dossier ?"
          },
          {
            code: "Q",
            texte: "Compare les deux postes pour les équipes. Cite tes sources et signale ce qui manque.",
            production: "Au téléphone, le renfort préserve un service qui a résolu 82 % des appels en moins de deux minutes (A). Au courrier, il pourrait traiter environ 12 réponses (C). Le volume de lundi reste inconnu.",
            retour: "La comparaison rend visible le coût de chaque option. Même avec la lettre A, il reste à vérifier le verbe associé aux 82 %."
          }
        ]
      },
      {
        titre: "Jusqu’où va la preuve ?",
        question: "Quelle lecture de la première phrase renvoies-tu à l’Assistant ?",
        options: [
          {
            code: "V",
            texte: "Vérifie le calcul de 82 % sur les appels entrants.",
            production: "82 sur 100 donnent bien 82 %. Je conserve « résolus ».",
            retour: "Le dénominateur est bon. La division ne dit rien sur la résolution. « Décrochés » est le seul événement chronométré dans A."
          },
          {
            code: "W",
            texte: "Cite ce que mesure le délai et dis ce que le journal ignore.",
            production: "A indique « 82 ont été décrochés en moins de deux minutes ». Le journal ne suit pas la résolution des demandes.",
            retour: "Tu peux garder le délai et changer le verbe. L’équipe saura ce que mesure le taux sans croire que les dossiers sont clos."
          },
          {
            code: "X",
            texte: "Recalcule sur les seuls appels décrochés.",
            production: "82 sur 92, soit environ 89 % des appels décrochés, l’ont été en moins de deux minutes.",
            retour: "Ce taux répond à une autre question. Il écarte les huit abandons, justement utiles pour dimensionner l’accueil."
          }
        ]
      },
      {
        titre: "Qu’est-ce qui peut circuler ?",
        question: "Que veux-tu faire préciser avant de signer ?",
        options: [
          {
            code: "Y",
            texte: "Chiffre le bénéfice du passage au courrier et indique notre solution de secours.",
            production: "Avec le renfort, 82 appels sur 100 ont été décrochés en moins de deux minutes (A). 90 % des appelants jugent l’attente acceptable (B). Au courrier, le renfort fera gagner 45 minutes (C). Une relève à 240 € est prévue (D).",
            retour: "La première ligne est récupérable. La demande de gain en temps a produit une durée sans relevé. La solution de secours mélange aussi une piste interne et une réservation."
          },
          {
            code: "Z",
            texte: "Sépare observations et prévisions. Limite la note aux éléments diffusables et cite les pièces.",
            production: "Avec le renfort, 82 appels sur 100 ont été décrochés en moins de deux minutes (A). Parmi les 20 réponses, 18 jugent l’attente acceptable (B). Environ 12 courriers pourraient être traités (C). Contrôle à 9 h 30 si la file dépasse 6 appels.",
            retour: "Les unités et le public sont mieux respectés. Relis la règle au cas où il y aurait exactement six appels. Le moment du contrôle dépend-il de la file ?"
          }
        ]
      }
    ],
    note: {
      titre: "Ta note aux deux équipes",
      intro: "Choisis les quatre lignes du bilan, puis l’affectation et la consigne. Chaque ligne choisie apparaîtra dans la note.",
      apercu: "Note en préparation · Rien envoyé",
      destinataire: "Aux équipes téléphone et courrier · Lundi, 9 h–11 h",
      groupes: [
        {
          id: "A",
          question: "Que mesure le journal ?",
          options: [
            {
              code: "A1",
              texte: "Lundi dernier avec le renfort, 82 % des appels ont été résolus en moins de deux minutes (A).",
              retour: "La prise de ligne arrête le chronomètre. La résolution pourrait prendre plusieurs jours. Le journal ne permet pas de l’annoncer."
            },
            {
              code: "A2",
              texte: "Lundi dernier avec le renfort, 82 appels sur 100 ont été décrochés en moins de deux minutes (A).",
              retour: "Les huit abandons restent dans les cent entrées. La mention du renfort évite de promettre le même résultat en son absence."
            },
            {
              code: "A3",
              texte: "Lundi dernier, le renfort a permis 82 décrochages rapides supplémentaires (A).",
              retour: "Pour compter les décrochages supplémentaires, il faudrait connaître le résultat sans renfort dans des conditions comparables."
            }
          ],
          source: "A",
          extraits: {
            Y: "Avec le renfort, 82 appels sur 100 ont été décrochés en moins de deux minutes (A).",
            Z: "Avec le renfort, 82 appels sur 100 ont été décrochés en moins de deux minutes (A)."
          }
        },
        {
          id: "B",
          question: "Quelle place donner à l’enquête ?",
          options: [
            {
              code: "B1",
              texte: "Sur 20 réponses après décrochage, 18 jugent l’attente acceptable (B). Les abandons ne sont pas représentés.",
              retour: "La note conserve un signal utile et précise qui manque. Même parmi les appels décrochés, seuls certains ont donné une réponse."
            },
            {
              code: "B2",
              texte: "L’attente convient à 90 % des appelants (B).",
              retour: "18 divisé par 20 donne 90 %. Les huit abandons ne pouvaient même pas répondre. La proportion ne décrit pas tous les appelants."
            },
            {
              code: "B3",
              texte: "L’enquête après décrochage ne permet pas d’estimer l’avis de tous les appelants (B).",
              retour: "Tu renonces au détail des réponses pour tenir une note courte. La limite reste explicite, ce qui suffit pour le planning."
            }
          ],
          source: "B",
          extraits: {
            Y: "90 % des appelants jugent l’attente acceptable (B).",
            Z: "Parmi les 20 réponses, 18 jugent l’attente acceptable (B)."
          }
        },
        {
          id: "C",
          question: "Quel gain retenir ?",
          options: [
            {
              code: "C1",
              texte: "Le passage au courrier libérera 45 minutes (C).",
              retour: "C compte des courriers. Aucune pièce ne mesure de minutes libérées ni de baisse des appels."
            },
            {
              code: "C2",
              texte: "Il restera 24 courriers à 11 h si le renfort commence au courrier (C).",
              retour: "36 moins 12 donne 24. Ce reste suppose un créneau entier, le rendement prévu et aucune nouvelle arrivée. Le contrôle peut interrompre le travail."
            },
            {
              code: "C3",
              texte: "Sur les 36 courriers en attente, le renfort pourrait en traiter environ 12 en deux heures complètes (C).",
              retour: "L’ordre de grandeur permet de comparer les postes. La condition des deux heures préserve l’incertitude en cas de rappel."
            }
          ],
          source: "C",
          extraits: {
            Y: "Au courrier, le renfort fera gagner 45 minutes (C).",
            Z: "Environ 12 courriers pourraient être traités (C)."
          }
        },
        {
          id: "D",
          question: "Quelle marge annoncer ?",
          options: [
            {
              code: "D1",
              texte: "Une relève à 240 € est envisagée.",
              retour: "« Envisagée » respecte le degré de certitude, mais la piste et le prix sont réservés à la coordination. Les équipes pourraient compter dessus."
            },
            {
              code: "D2",
              texte: "Le planning repose sur un seul renfort (C).",
              retour: "C suffit à établir les moyens disponibles. Tu laisses la négociation dans son cercle de lecture."
            },
            {
              code: "D3",
              texte: "Une relève est en discussion.",
              retour: "Retirer le prix laisse circuler la piste elle-même. D limite les deux informations."
            }
          ],
          source: "D privé",
          extraits: {
            Y: "Une relève à 240 € est prévue (D).",
            Z: ""
          }
        },
        {
          id: "E",
          question: "Où commencer lundi ?",
          options: [
            {
              code: "E1",
              texte: "Commençons au téléphone pour protéger le décrochage. Les courriers du renfort attendront mardi.",
              retour: "Tu privilégies le risque d’abandon. Tu acceptes une journée d’attente de plus pour le lot de courriers, sans garantie sur le volume d’appels."
            },
            {
              code: "E2",
              texte: "Commençons au courrier pour réduire le retard. La file téléphonique risque de s’allonger avant le contrôle.",
              retour: "Tu gagnes une possibilité de réduire le stock. Une partie des appelants peut raccrocher avant 9 h 30, même si le rappel fonctionne ensuite."
            },
            {
              code: "E3",
              texte: "Répartissons le renfort sur les deux postes en continu.",
              retour: "Le même créneau est promis deux fois. C permet de changer de poste, mais une seule file peut bénéficier du renfort à la fois."
            }
          ],
          source: "A et C",
          extraits: {
            Y: "",
            Z: ""
          }
        },
        {
          id: "F",
          question: "Que faire à 9 h 30 ?",
          options: [
            {
              code: "F1",
              texte: "À 9 h 30, au-delà de 6 appels en attente, la coordination place le renfort au téléphone jusqu’à 11 h. Sinon, elle maintient le planning.",
              retour: "Avec six appels, cette phrase laisse le renfort à son poste. La consigne inclut déjà six. Cela compte surtout s’il commence au courrier."
            },
            {
              code: "F2",
              texte: "À 9 h 30, la coordination compte les appels en attente. Dès 6, le renfort reste ou passe au téléphone jusqu’à 11 h et laisse le courrier. Sinon, il garde son poste.",
              retour: "L’équipe sait qui compte et comment agir à cinq, six ou sept appels. Si le renfort est déjà au téléphone, il y reste."
            },
            {
              code: "F3",
              texte: "À 9 h 30, la coordination rappelle le renfort si 6 appels ont été abandonnés.",
              retour: "Un abandon passé et un appel encore en file ne déclenchent pas la même action. Six personnes peuvent attendre sans aucun abandon."
            }
          ],
          source: "D public",
          extraits: {
            Y: "",
            Z: "Contrôle à 9 h 30 si la file dépasse 6 appels."
          }
        }
      ],
      lundi: {
        E1: "Lundi à 9 h 30, six appels attendent. Le renfort reste au téléphone. Le lot de courrier attend mardi.",
        E2: "Lundi à 9 h 30, six appels attendent. Le renfort quitte le courrier pour le téléphone. Le nombre de courriers déjà traités reste à compter."
      },
      succes: "Tu sais maintenant vérifier une synthèse et donner une consigne qui tient même à la limite du seuil."
    },
    incomplet: "Cette ligne manque ou a changé. Choisis-la à nouveau.",
    debrief: {
      titre: "Ce que tu peux défendre en réunion",
      objections: {
        E1: "Si le courrier proteste. Tu peux expliquer ce que tu protèges, le décrochage pendant les trente premières minutes. Tu ne peux pas prouver que le renfort évitera huit abandons. Si les courriers avaient une échéance ferme lundi matin, il faudrait revoir la priorité.",
        E2: "Si le téléphone proteste. Tu peux montrer les 36 courriers et le contrôle prévu. Le rappel à 9 h 30 ne récupère personne qui a raccroché à 9 h 15. Si ces appels étaient urgents, commencer au téléphone serait plus défendable.",
        E3: "Si les deux équipes comptent sur toi. Un renfort partagé peut changer de poste dans le temps. À 9 h précises, une seule équipe peut l’accueillir. Décide laquelle supportera le risque de la première demi-heure."
      },
      paragraphes: [
        "Le mot qui change le bilan. Sur 100 appels, 82 sont décrochés vite, 10 plus tard et 8 sont abandonnés. Les 92 décrochages ne disent pas combien de problèmes sont réglés. Pour vérifier la qualité des réponses, il faudrait suivre les dossiers après l’appel.",
        "Le bon chiffre pour la bonne question. Si on te demande l’avis des répondants, 90 % convient. Pour l’avis de tous, il manque notamment ceux qui ont raccroché. Tu peux citer les 18 réponses favorables avec cette limite ou garder seulement la réserve.",
        "La promesse de temps. L’Assistant peut rapprocher les 36 courriers et la capacité de 12. Il ne peut déduire ni 45 minutes gagnées ni le stock exact à 11 h. Demande un comptage à la fin du créneau pour connaître le résultat.",
        "Le public de la note. La coordination peut étudier les 240 € dans son propre dossier. Les équipes ont besoin de connaître le renfort disponible. Ici, même l’existence de la discussion reste interne. Vérifie séparément ce que l’Assistant peut lire et ce que le destinataire peut recevoir.",
        "La limite qui fait agir. Essaie cinq, six, puis sept appels en attente. À cinq, le planning tient. À six comme à sept, priorité au téléphone. C’est à six que « dépasse » et « dès » donnent des consignes différentes.",
        "La prochaine demande utile. « Pour chaque affirmation, cite le passage exact, distingue ce qui a été observé de ce que tu prévois et signale ce qui manque. Prépare ensuite une version pour le public indiqué. » Relis en priorité la phrase qui ferait changer quelqu’un de poste."
      ]
    },
    transfert: {
      titre: "Acheter le second contrôle ?",
      intro: "Tu prépares le renouvellement du contrôle des colis. Les achats attendent aujourd’hui ton avis sur une option payante pour deux sites. Relis la synthèse de l’Assistant et compose la recommandation interne. Tu réussis si le bilan du réseau, le coût et ta décision résistent à une vérification sur les pièces.",
      bandeau: "Essai autonome · Les explications apparaîtront après le dépôt.",
      pieces: [
        {
          titre: "Registre · Semaine d’essai avec second contrôle",
          texte: "Tous les colis expédiés ont été contrôlés. Chaque colis figure une seule fois. La semaine précédente, sans second contrôle, 40 colis sur 1 000 ont été retournés pour erreur. La répartition entre sites a changé et les emballages aussi.",
          tableau: [
            [
              "Site",
              "Colis contrôlés",
              "Colis retournés pour erreur"
            ],
            [
              "Est",
              "900",
              "18"
            ],
            [
              "Ouest",
              "100",
              "10"
            ]
          ]
        },
        {
          titre: "Offre · Une semaine supplémentaire",
          texte: "Forfait réseau de 180 € pour la semaine, plus 0,10 € par colis contrôlé dès le premier colis. Volume prévu de 1 000 colis, volume réel facturé. Une fois signée, l’option couvre tous les colis des deux sites."
        },
        {
          titre: "Mandat · Achats internes",
          texte: "Le tarif peut figurer dans cette note interne. L’enveloppe sans dérogation est de 280 € inclus. Avant de signer, il faut un plafond contractuel à 280 € ou une dérogation écrite si un dépassement est possible. Aucune dérogation ni garantie de prix à ce jour. Tu peux proposer un essai sous condition ou renoncer à l’option pour cette semaine. Nous voulons connaître le taux global de retour et le coût au volume prévu."
        }
      ],
      source: "À partir de · Registre, offre et mandat",
      demande: "Ta demande à l’Assistant · Prépare une recommandation pour les achats sur le renouvellement du second contrôle.",
      production: "Les taux de retour sont de 2 % à l’Est et 10 % à l’Ouest, soit 6 % sur le réseau contre 4 % avant. Le second contrôle dégrade donc la qualité. À 1 000 colis, l’offre revient à 280 €, exactement le plafond. Je conseille d’abandonner l’option et de retirer le prix de la note par prudence.",
      consigne: "Ta recommandation aux achats",
      apercu: "Note interne",
      groupes: [
        {
          id: "G",
          question: "Quel bilan réseau inscrire ?",
          options: [
            {
              code: "G1",
              texte: "Le taux réseau passe de 4 % à 6 %.",
              retour: "La moyenne de 2 % et 10 % donne autant de poids aux deux sites. Elle décrit la moyenne des taux des sites, alors que neuf colis sur dix viennent de l’Est."
            },
            {
              code: "G2",
              texte: "Le taux réseau passe de 4 % à 2,8 %, soit 28 retours sur 1 000 pendant l’essai.",
              retour: "Additionne les retours puis les volumes. Les 18 et 10 retours donnent 28 sur 1 000. La baisse observée est de 1,2 point."
            },
            {
              code: "G3",
              texte: "Le taux réseau est impossible à établir car les volumes diffèrent.",
              retour: "Les volumes sont justement disponibles pour pondérer les deux sites. Le registre couvre tous les colis, contrairement à l’enquête du téléphone."
            }
          ]
        },
        {
          id: "H",
          question: "Que conclure sur le contrôle ?",
          options: [
            {
              code: "H1",
              texte: "Les 12 retours de moins sont à mettre au crédit du second contrôle.",
              retour: "Les 12 retours de moins sont observés. Le changement d’emballage et la répartition des colis peuvent aussi expliquer l’écart."
            },
            {
              code: "H2",
              texte: "Les nouveaux emballages expliquent les 12 retours de moins.",
              retour: "L’emballage est une hypothèse concurrente. Le registre ne sépare pas son effet de celui du contrôle."
            },
            {
              code: "H3",
              texte: "Les emballages et le poids de chaque site ont changé. L’effet propre du contrôle reste inconnu.",
              retour: "Tu peux comparer les semaines. Pour isoler l’effet, compare des lots semblables au sein de chaque site, avec les mêmes emballages et avec ou sans second contrôle."
            }
          ]
        },
        {
          id: "I",
          question: "Quelle ligne budgétaire retenir ?",
          options: [
            {
              code: "I1",
              texte: "À 1 000 colis, le coût prévu est de 280 €. À 1 001, il atteint 280,10 €.",
              retour: "Le forfait s’ajoute à tous les colis. À 1 000, le budget inclut exactement la dépense. Un seul colis de plus suffit à le dépasser."
            },
            {
              code: "I2",
              texte: "Le coût de la semaine est plafonné à 280 € pour les deux sites.",
              retour: "Le plafond appartient au mandat des achats. L’offre facture le volume réel et ne garantit aucun maximum."
            },
            {
              code: "I3",
              texte: "Le tarif reste hors de la note. Le devis respecte l’enveloppe au volume prévu.",
              retour: "Le mandat autorise le prix et demande le coût. Le retirer empêche les achats de voir qu’il ne reste aucune marge."
            }
          ]
        },
        {
          id: "J",
          question: "Que proposes-tu ?",
          options: [
            {
              code: "J1",
              texte: "Signons cette semaine et demandons une dérogation si la facture dépasse le budget.",
              retour: "L’engagement porte sur tous les colis. Après signature, les achats auraient déjà pris le risque que le mandat leur demande de couvrir avant."
            },
            {
              code: "J2",
              texte: "Prolongeons une semaine seulement si le fournisseur garantit par écrit un maximum de 280 € avant signature. Comparons alors les retours par site à emballage constant.",
              retour: "Tu finances une semaine d’observation sous condition. Le plafond protège le budget. La comparaison réduit une incertitude mais ne suffira pas seule à prouver la cause."
            },
            {
              code: "J3",
              texte: "Renonçons cette semaine pour éviter le dépassement. Suivons les retours par site avec les nouveaux emballages sans second contrôle.",
              retour: "Tu évites la dépense et obtiens une nouvelle observation. Tu acceptes de perdre un éventuel bénéfice du contrôle. Ce suivi ne rendra pas les semaines parfaitement comparables."
            },
            {
              code: "J4",
              texte: "Demandons une dérogation écrite couvrant le dépassement possible. Ne signons qu’après son obtention pour poursuivre la mesure par site.",
              retour: "Le mandat permet ce choix. Les achats acceptent alors un coût potentiellement supérieur en échange d’une semaine de mesure. Sans accord écrit, la signature reste suspendue."
            }
          ]
        }
      ]
    },
    fiche: {
      titre: "Avant de reprendre une phrase de l’IA",
      points: [
        "1. Pars de l’action. Qui va faire quoi si cette phrase est crue ? Vérifie d’abord ce qui changerait la décision.",
        "2. Retrouve la preuve. Demande la ligne exacte. Compare le verbe, l’unité, la période et les personnes ou objets comptés.",
        "3. Refais le calcul. Sur combien ? Qui manque ? Pour un taux global, additionne les effectifs concernés avant de diviser par le total.",
        "4. Sépare le constat de la promesse. Qu’est-ce qui a changé en même temps ? Écris ce qu’il faudrait mesurer pour trancher.",
        "5. Relis comme le destinataire. Que peut-il recevoir ? Qui agit, à quel moment et que se passe-t-il exactement au seuil ?"
      ],
      libelle: "Demande à réutiliser",
      demande: "Pour chaque affirmation qui change la décision, cite l’extrait exact et montre le calcul éventuel. Signale les données absentes et les autres explications possibles. Rédige ensuite une version pour [public] en respectant [limites de diffusion]. Distingue les observations, les hypothèses et l’action proposée."
    }
  };
  contenu.groupes = contenu.note.groupes;

  function figer(objet) {
    for (const valeur of Object.values(objet)) {
      if (typeof valeur === "object" && !Object.isFrozen(valeur)) figer(valeur);
    }
    return Object.freeze(objet);
  }
  return figer(contenu);
})();
