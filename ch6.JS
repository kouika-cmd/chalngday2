const prompt =require("prompt-sync")({sigint:true});
let annee=parseInt(prompt("entrer lannee :"))
if ((annee%4===0 && annee%100!==0 ) || (annee%400===0)){
    console.log(annee,"Année bissextile ");
}
else{
    console.log(annee,"n'est pas Année bissextile ");
}