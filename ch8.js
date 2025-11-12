const prompt =require("prompt-sync")({sigint:true});
let  motdePasse=prompt("Donne un coleur :");
switch(motdePasse){
    case "rouge":
    console.log('Arete');
    break;
    case "jaune":
    console.log("preparer-vous");
    break;
    case "vert":
    console.log("allez");
    break;
    default:
        console.log("entrer un coleur svpl");
        break;
}