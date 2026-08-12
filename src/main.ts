// import { crocodile } from './crocodile'; // 'Crocodile' com C maiúsculo

// A classe começa com C maiúsculo, a variável começa com c minúsculo
//const meuCrocodilo = new crocodile("Marcio, the crocodale", 34);//

//meuCrocodilo.mover();
//meuCrocodilo.swim();  


import { Animal } from './animal';
import { crocodile } from './crocodile';
import { dog } from './dog';
import { owl } from './owl';

// 1. Cria cada animal separadamente em variáveis comuns
const cachorro = new dog("Rex", 5);
const coruja = new owl("Hedwig", 2);
const crocodilo = new crocodile("Marcio", 34);

// 2. Cria o array de animais inicialmente vazio
const listaDeAnimais: Animal[] = [];

// 3. Adiciona (empurra) cada animal para dentro da lista
listaDeAnimais.push(cachorro);
listaDeAnimais.push(coruja);
listaDeAnimais.push(crocodilo);

// Percorrendo o array e chamando o método eat() de cada um
for (const animal of listaDeAnimais) {
    animal.eat(); 
  }

  