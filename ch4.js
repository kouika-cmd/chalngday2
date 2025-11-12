const prompt = require("prompt-sync")({sigint:true});
let nbr1=parseInt(prompt("ecrire nombre 1 :"))
let nbr2=parseInt(prompt("ecrire nobre 2 :"))
if(nbr1>nbr2){
    console.log(nbr1,"est plus grand")
}
else if (nbr1<nbr2){
    console.log(nbr2,"est plus grand")
}
else if(nbr1===nbr2){
    console.log("egalite")
}