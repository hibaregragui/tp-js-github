const notes = [12, 8, 15, 10, 7];
let somme = 0;
let meilleure = notes[0];
let nombre = 0;

for (let i=0; i<notes.length; i++){
    somme += notes[i];
    if (notes[i]>meilleure){
        meilleure = notes[i];
    }
    if (notes[i]>=10){
        nombre++;
    }
}

let moyenne = somme / notes.length;

console.log("La moyenne:", moyenne);
console.log("La meilleure note:", meilleure);
console.log("Le nombre de note supérieure ou égale à 10:", nombre);