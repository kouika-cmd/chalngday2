const prompt = require("prompt-sync")({sigint:true});
let age= parseInt(prompt("entrer votre age :"))
if (age>=18){
    console.log("Éligibl au vote")
}
else{
    console.log("Non éligible")
}