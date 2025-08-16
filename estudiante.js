"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Estudiante = void 0;
var Estudiante = /** @class */ (function () {
    function Estudiante(nombre, edad, carrera) {
        this.nombre = nombre;
        this.edad = edad;
        this.carrera = carrera;
    }
    Estudiante.prototype.mostrarDatos = function () {
        console.log("Nombre: ".concat(this.nombre));
        console.log("Edad: ".concat(this.edad));
        console.log("Carrera: ".concat(this.carrera));
    };
    Estudiante.prototype.presentarse = function () {
        console.log("Hola, soy ".concat(this.nombre, " y estudio ").concat(this.carrera, "."));
    };
    return Estudiante;
}());
exports.Estudiante = Estudiante;
