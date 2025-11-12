const prompt =require("prompt-sync")({sigint:true});
let user=prompt("entre user name :")
let motdePasse=parseInt(prompt("entrer mtps"))
if (user==="admin" &&motdePasse===1234){
    console.log(" Bienvenue Admin")
}
else if (user==="admin"){
    console.log("Mot de passe incorrect")
}
else {
    console.log("utilisateur introvable")
}