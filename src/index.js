console.log("Bienvenue dans le programme de calculatrice !");
console.log("Veuillez choisir une opération :");
console.log("1. Addition");
console.log("2. Soustraction");
console.log("3. Multiplication");
console.log("4. Division");
let operation = 0;
let nbre1 = 0;
let nbre2 = 0;
const readline = require('readline');
const { addition } = require('./calculator/addition');
const { soustraction } = require('./calculator/soustraction');
const { multiplication } = require('./calculator/multiplication');
const { division } = require('./calculator/division');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function calculator() {
    rl.question("Quel est votre operation ? ", (operation) => {
        rl.question("Entrez le premier nombre:", (nbre1) => {
            rl.question("Entrez le deuxieme nombre:", (nbre2) => {
                const op = Number(operation);
                const a = Number(nbre1);
                const b = Number(nbre2);
                if (op == 1) {
                    addition(a, b);
                    console.log(`L'addition de ${a} et ${b} est : ${addition(a, b)}`);
                }
                else if (op == 2) {
                    soustraction(a, b);
                    console.log(`La soustraction de ${a} et ${b} est : ${soustraction(a, b)}`);
                }
                else if (op == 3) {
                    multiplication(a, b);
                    console.log(`La multiplication de ${a} et ${b} est : ${multiplication(a, b)}`);
                }
                else if (op == 4) {
                    division(a, b);
                    if (b === 0) {
                        console.log("Erreur : Division par zéro !");
                    } else {
                        console.log(`La division de ${a} et ${b} est : ${division(a, b)}`);
                    }
                }
                else {
                    console.log("Operation non reconnue");
                }

                rl.question("Voulez-vous effectuer une autre opération ? (oui/non) ", (answer) => {
                    if (answer.toLowerCase() === "oui") {
                        calculator();
                    } else {
                        console.log("Merci d'avoir utilisé ma calculatrice !");
                        rl.close();
                    }
                })    
            });
        });
    });
}
calculator();
// else {
//     console.log("Operation non reconnue")
// }


// const { a, b, addition } = require('./calculator/addition');
// console.log(`L'addition de ${a} et ${b} est : ${addition(a, b)}`);
// const { c, d, soustraction } = require('./calculator/soustraction');
// console.log(`La soustraction de ${c} et ${d} est : ${soustraction(c, d)}`);
// const { e, f, multiplication } = require('./calculator/multiplication');
// console.log(`La multiplication de ${e} et ${f} est : ${multiplication(e, f)}`);
// const { g, h, division } = require('./calculator/division');
// console.log(`La division de ${g} et ${h} est : ${division(g, h)}`);
