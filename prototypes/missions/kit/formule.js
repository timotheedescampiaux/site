"use strict";
const base = '=SI(B2<C2;"Oui";"Non")';
const robuste = '=SI(ESTNUM(B2);SI(B2<C2;"Oui";"Non");"")';
missionV2({
  id:"m-formule",stamp:"Formule éprouvée",titre:"La formule que tu cherches",app:Tableur,
  objectif:"Remplis « À commander » et laisse les stocks inconnus de côté",
  lecon:"Des exemples fixent la limite exacte. ESTNUM distingue un stock de zéro d’une case encore vide.",
  etapes:[
    {
      nom:"Formule de stock",fil:"stock",consigne:"Affiche Oui si le stock est sous le seuil, Non sinon. Commence en D2.",
      indice:"En D2, je veux…",defaut:"Propose une formule de stock.",action:"Coller dans D2",
      bilan:"Observe les rubans. Sans stock renseigné, la comparaison les traite comme un stock de zéro.",
      suite:"Améliorer la formule",conseil:"Donne deux lignes d’exemple pour illustrer ta règle.",
      ingredients:[
        {id:"regle",libelle:"Règle",motifs:["sous","inferieur","moins","<","seuil"],suggestion:"Oui si le stock est sous le seuil, Non sinon.",effet:"Le signe < exclut l’égalité."},
        {id:"colonnes",libelle:"Colonnes",motifs:[/b2|c2|d2|colonne/],suggestion:"En D2, compare le stock B2 au seuil C2."},
        {id:"exemples",libelle:"3 exemples",motifs:[/4.*8|12.*6|6.*6/,"stylos","blocs"],suggestion:"4 sur 8 → Oui, 12 sur 6 → Non, 6 sur 6 → Non.",effet:"Les exemples montrent aussi le cas limite."}
      ],
      reponses:[
        {si:["exemples"],texte:base+"\n4 < 8 donne Oui. 12 dépasse 6 et 6 égale 6, donc Non dans ces deux cas."},
        {si:["colonnes"],texte:base+"\nÀ la recopie, B2 et C2 deviennent B3 et C3, puis B4 et C4."},
        {si:["regle"],texte:base+"\nSeul un stock strictement inférieur au seuil donne Oui."},
        {texte:base+"\nColle cette formule, puis recopie-la vers le bas."}
      ]
    },
    {
      fil:"stock",consigne:"Demande une version qui laisse D vide quand B est vide. Puis recopie-la.",
      indice:"Si le stock est vide…",defaut:"Améliore la formule.",action:"Coller dans D2",
      bilan:"La ligne Rubans reste vide. Les articles à commander ressortent en doré.",
      suite:"Terminer le tableau",conseil:"ESTNUM vérifie que le stock est un nombre.",
      ingredients:[
        {id:"vide",libelle:"Cellule vide",motifs:["vide","manqu","renseigne","absent","inconnu","rempli"],suggestion:"Si B est vide, laisse D vide.",effet:"Une case vide reste en attente."},
        {id:"couleur",libelle:"Mise en forme",motifs:["couleur","forme","surlign","colore","conditionnel"],suggestion:"Explique la mise en forme conditionnelle."}
      ],
      reponses:[{si:["vide"],texte:robuste+'\nESTNUM(B2) accepte zéro. Si B2 est vide, "" laisse la réponse vide.'},
        {texte:robuste+"\nCette version ne compare que les stocks numériques."}],
      relances:[{si:["couleur"],adapter:t=>t+"\nSélectionne D2:D6. Choisis une mise en forme conditionnelle quand le texte vaut Oui, avec un fond doré."}]
    }
  ]
});
