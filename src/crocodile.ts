import { Animal } from "./animal";

// Subclasse crocodile
export class crocodile extends Animal {


  constructor(nome: string, idade: number) {
    super(nome, idade);

  }

  swim(): void {
    console.log(`${this.nome}  is swiming.`);
  }
}