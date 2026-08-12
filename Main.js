"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const spell_1 = require("./spell");
const wizard_1 = require("./wizard");
const house_1 = require("./house");
// HOUSES
const gryffindor = new house_1.House(`Gryffindor`, `Godric Gryffindor`);
const slytherin = new house_1.House(`Slytherin`, `Salazar Slytherin`);
// SPELLS
const avadaKedavra = new spell_1.Spell(`Avada Kedavra`, 80, 35);
const alohomora = new spell_1.Spell(`Alohomora`, 50, 20);
const expelliarmus = new spell_1.Spell(`Expelliarmus`, 70, 25);
// WIZARDS
const wizard1 = new wizard_1.Wizard(`Antony`, gryffindor);
const wizard2 = new wizard_1.Wizard(`Hermione`, gryffindor);
const wizard3 = new wizard_1.Wizard(`Draco`, slytherin);
// aprendendo magias diferentes
wizard1.learnMagic(alohomora);
wizard1.learnMagic(avadaKedavra);
wizard1.learnMagic(alohomora); // tentativa de aprender de novo -> deve ser bloqueada
wizard2.learnMagic(expelliarmus);
wizard3.learnMagic(avadaKedavra);
// usando magias
wizard1.useMagic(`Alohomora`);
wizard2.useMagic(`Expelliarmus`);
wizard3.useMagic(`Avada Kedavra`);
wizard1.useMagic(`Expelliarmus`); // Antony nao conhece essa -> deve falhar
// recuperando mana
wizard1.restoreMana(20);
// alterando pontuacao das casas
gryffindor.addPoints(50);
slytherin.removePoints(20);
// estado final
console.log(`\n--- Final state ---`);
console.log(wizard1.showInformation());
console.log(wizard2.showInformation());
console.log(wizard3.showInformation());
console.log(gryffindor.showInformation());
console.log(slytherin.showInformation());
