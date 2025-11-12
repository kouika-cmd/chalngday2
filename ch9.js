const prompt =require("prompt-sync")({sigint:true});
let  nombre=parseInt(prompt("Donne un nombre :"));


switch (true){
case (nombre%3===0):
    console.log("Fizz");
    break;
     case (nombre%5===0):
            console.log("Buzze");
            break;
         case  (nombre%3===0 && nombre%5===0):
          console.log("FizzBuzz");
             break;
             default:
  console.log(nombre);
  break;
}
