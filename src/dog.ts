import { Animal } from "./animal";


export class dog extends Animal{

    bark():void{
        console.log(`${this.nome} is barking`)
    }

}