import { Persona } from "./persona";

export class Estudiante implements Persona {
    constructor(public nombre: string, public edad: number, public carrera: string) {}

    mostrarDatos(): void {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Edad: ${this.edad}`);
        console.log(`Carrera: ${this.carrera}`);
    }

    presentarse(): void {
        console.log(`Hola, soy ${this.nombre} y estudio ${this.carrera}.`);
    }
}
