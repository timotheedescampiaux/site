# Décision du 15 janvier 2027

**Le fondateur invite la vague 1 du 25 janvier uniquement si les huit contrôles sont verts.** Un rouge ou un inconnu reporte les invitations. Après correction, refaire le contrôle et dater la nouvelle preuve.

Les 14 et 15 janvier, trois proches hors cohorte testent la vraie infrastructure sur iOS, Android et ordinateur. Après vérification de l’information, des contrats et des accès, parcourir inscription, reconnexion, progression, export et suppression, dans cet ordre. Le contrôle 8 vient des séances antérieures sur prototype.

Copier cette grille hors dépôt. Pour chaque ligne, joindre une preuve datée avec la version testée, sans identifiant, adresse, lien de connexion ni contenu saisi. Le fondateur tranche selon le [plan, § 6](../plan-vers-la-beta.md) et le [protocole](../protocole-tests-utilisateurs.md).

- **Vert** si la preuve confirme toutes les conditions de la ligne.
- **Rouge** dès qu’un échec est constaté.
- **Inconnu** si la vérification manque ou reste partielle sans échec constaté.

| N° | Contrôle | Preuve attendue pour passer au vert | Qui la produit | État |
|---|---|---|---|---|
| 1 | Connexion | Tableau des délais entre demande et réception du lien magique ou du code, chacun strictement inférieur à 120 secondes sur Gmail, Outlook et une boîte de fournisseur d’accès. Confirmer l’ouverture sur téléphone. | Testeurs de la vague 0, chronométrés par le fondateur | Inconnu |
| 2 | Séparation des comptes | Rapport du test automatique réussi et essai croisé dans les deux sens entre deux comptes. Aucune donnée de l’autre compte visible, y compris dans l’export. | Responsable technique | Inconnu |
| 3 | Suppression | Comptages avant et après suppression. Aucun compte, donnée associée ou contact Brevo restant pour les comptes supprimés. | Responsable technique | Inconnu |
| 4 | Navigateur | Grille par support après connexion, reconnexion et déconnexion. Zéro adresse e-mail conservée dans les stockages local et de session, cookies, caches et IndexedDB. | Responsable technique | Inconnu |
| 5 | Mesure | Tableau des sept événements du protocole avec déclenchement et réception en base pour chacun. Vérification des champs reçus, zéro texte saisi. | Responsable technique | Inconnu |
| 6 | Fins de mission | Matrice des 8 missions initiales et des 6 du lot A sur téléphone et ordinateur. Les 28 cases confirment la fin, l’événement `mission_terminee` et le tampon enregistré. | Responsable technique avec les testeurs | Inconnu |
| 7 | Information et contrats | Liste de vérification des mentions légales et de la page données publiées et complètes. Confirmation de signature de chaque accord de traitement des données (DPA), contrats conservés à part. | Fondateur | Inconnu |
| 8 | Promesse et autonomie | [Relevé agrégé](seances-hors-cohorte.md) de cinq séances exploitables, dont au moins deux sur téléphone. Au moins quatre personnes comprennent la promesse initiale et terminent seules « compte rendu ». | Fondateur, animateur des cinq séances | Inconnu |

**D014 — Pas de vente pour l’instant.** La décision porte uniquement sur les invitations à la bêta gratuite.
