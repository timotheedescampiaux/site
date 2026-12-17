"use strict";
// Petit interpréteur sans exécution de code. Grille indexée depuis A1.
function calculer(formule, grille) {
  const tokens = formule.replace(/^\s*=/,"").match(/"(?:[^"]|"")*"|\$?[a-z]+\$?\d+|[a-z.]+|-?\d+(?:,\d+)?|<=|>=|<>|\S/gi) || [];
  let pos = 0;
  function lire(attendu) {
    const t = tokens[pos++];
    if (!t || (attendu && t !== attendu)) throw Error("Expression à compléter");
    return t;
  }
  function adresse(t) {
    const [,col,row] = /^\$?([A-Z]+)\$?(\d+)$/i.exec(t);
    return [+row-1, [...col.toUpperCase()].reduce((n,c)=>26*n+c.charCodeAt(0)-64,0)-1];
  }
  function comparer(a,op,b) {
    if (a === "" && typeof b === "number") a = 0;
    if (typeof a === "string") a = a.toLowerCase();
    if (typeof b === "string") b = b.toLowerCase();
    return {"=":a===b,"<>":a!==b,"<":a<b,">":a>b,"<=":a<=b,">=":a>=b}[op];
  }
  function fonction(nom,args) {
    const [a,b,c,d] = args;
    const nombres = args.flat(2).filter(Number.isFinite);
    switch(nom) {
      case "SI": return a ? b : c;
      case "ESTNUM": return Number.isFinite(a);
      case "SOMME": return nombres.reduce((s,v)=>s+v,0);
      case "MOYENNE": return fonction("SOMME",args)/nombres.length;
      case "NB.SI": {
        const [,op,val] = /^(<=|>=|<>|<|>|=)?(.*)$/.exec(String(b));
        const cible = /^-?\d+(,\d+)?$/.test(val) ? Number(val.replace(",",".")) : val;
        return a.flat().filter(v=>comparer(v,op||"=",cible)).length;
      }
      case "RECHERCHEV": {
        const ligne = d === false || d === 0 ? b.find(r=>comparer(r[0],"=",a))
          : b.filter(r=>comparer(r[0],"<=",a)).pop();
        if (!ligne || ligne[c-1] === undefined) throw Error("Référence absente");
        return ligne[c-1];
      }
      default: throw Error("Fonction indisponible");
    }
  }
  function valeur() {
    const t = lire();
    if (t.startsWith('"')) return t.slice(1,-1).replace(/""/g,'"');
    if (/^[-\d]/.test(t)) return Number(t.replace(",","."));
    if (/^(vrai|faux)$/i.test(t)) return t.toUpperCase()==="VRAI";
    if (tokens[pos] === "(") {
      lire();
      const args = [expression()];
      while (tokens[pos] === ";") { lire(); args.push(expression()); }
      lire(")");
      return fonction(t.toUpperCase(),args);
    }
    const [y,x] = adresse(t);
    if (tokens[pos] !== ":") return grille[y]?.[x] ?? "";
    lire();
    const [fin,droite] = adresse(lire());
    return grille.slice(y,fin+1).map(row=>row.slice(x,droite+1));
  }
  function expression() {
    const a = valeur();
    return ["=","<>","<",">","<=",">="].includes(tokens[pos]) ? comparer(a,lire(),valeur()) : a;
  }
  const resultat = expression();
  if (pos !== tokens.length || (typeof resultat==="number" && !Number.isFinite(resultat))) throw Error("Calcul indisponible");
  return resultat;
}
function recopier(formule, decalage) {
  return formule.replace(/"(?:[^"]|"")*"|(\$?[A-Z]+)(\$?)(\d+)/gi,
    (mot,col,fixe,n)=> !col || fixe ? mot : col+(Number(n)+decalage));
}
if (typeof module !== "undefined") module.exports = {calculer, recopier};
