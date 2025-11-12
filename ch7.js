const prompt =require("prompt-sync")({sigint:true});
let  motdePasse=prompt("Donne un mot de passe :");
let chiffre=/(?=.*\d)/
let char=/(?=.*[@$!%*?&])/

switch (true){
case (motdePasse.length<6):
    console.log("Faible");
    break;
     case (motdePasse.length>=8 && chiffre.test(motdePasse) && char.test(motdePasse)):
            console.log("Fort");
            break;
         case  (motdePasse.length>=6 && chiffre.test(motdePasse)):
          console.log("Moyen");
             break;
             default:
  console.log("Faible");
  break;

      
            
          
}

