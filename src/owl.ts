import { Animal } from "./animal";

export class owl extends Animal{
    fly(): void{
        console.log(`${this.nome} is flying`)
    }
}