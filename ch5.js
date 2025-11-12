const prompt = require("prompt-sync")({sigint:true});
let note=parseInt(prompt("entrer la note :"))
switch (true){
case (note<60):
    console.log("F");
    break;
    case  (note >= 60 && note <= 69):
        console.log("D");
        break;
        case (note >= 70 && note <= 79):
            console.log("C");
            break;
            case (note >=80 && note<=89):
                console.log("B");
                break;
                case (note >=90 && note<=100):
                    console.log("A");
                    break;
}
