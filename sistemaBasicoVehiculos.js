class Vehiculo {
    constructor(marca, modelo, anio) {
        this.marca = marca;
        this.modelo = modelo;
        this.anio = anio;
    }

    obtenerDetalles() {
        console.log(`El vehículo tiene como marca ${this.marca}, modelo ${this.modelo} y año ${this.anio}`);
    }
}

class Coche extends Vehiculo {
    constructor(marca, modelo, anio, numeroPuertas) {
        super(marca, modelo, anio);
        this.numeroPuertas = numeroPuertas;
    }

    obtenerDetalles() {
        console.log(`El coche tiene como marca ${this.marca}, modelo ${this.modelo}, año ${this.anio} y número de puertas ${this.numeroPuertas}`);
    }
}

class Moto extends Vehiculo {
    constructor(marca, modelo, anio, cilindrada) {
        super(marca, modelo, anio);
        this.cilindrada = cilindrada;
    }

    obtenerDetalles() {
        console.log(`La moto tiene como marca ${this.marca}, modelo ${this.modelo}, año ${this.anio} y cilindrada ${this.cilindrada}`);
    }
}

const coche1 = new Coche("BMW", 2025, "ABC123", 5);
coche1.obtenerDetalles();
const coche2 = new Coche("Audi", 2024, "ELA675", 3);
coche2.obtenerDetalles();

const moto1 = new Moto("AKT", 2020, "ASR456", 600);
moto1.obtenerDetalles();
const moto2 = new Moto("Yamaha", 2023, "YTR678", 2500);
moto2.obtenerDetalles();