const prompt = require("prompt-sync")({sigint:true});
let number = parseInt(prompt("entrer le nombre :"))
if (number % 2 === 0){
    console.log(number,"est paire")
}
else{
    console.log(number,"est impair")
}