const prompt = require ("prompt-sync")({sigint:true});
let number=parseInt(prompt("ecrire le nombre :"))
if (number>0){
    console.log(number,"est positif ")
}
else if (number<0){
    console.log(number,"est negatif")
}
if (number=0){
    console.log(number,"est null")
}