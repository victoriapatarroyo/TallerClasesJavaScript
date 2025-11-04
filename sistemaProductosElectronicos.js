class Producto {
    constructor(nombre, precio, marca) {
        this.nombre = nombre;
        this.precio = precio;
        this.marca = marca;
    }

    descripcion() {
        console.log(`El producto ${this.nombre} de la marca ${this.marca} tiene un precio de ${this.precio}`);
    }
}

class Telefono extends Producto {
    constructor(nombre, precio, marca, almacenamiento, ram) {
        super(nombre, precio, marca);
        this.almacenamiento = almacenamiento;
        this.ram = ram;
    }

    descripcion() {
        console.log(`El producto ${this.nombre} de la marca ${this.marca} tiene un precio de ${this.precio}.  Su almacenamiento es de ${this.almacenamiento} y su RAM es de ${this.ram}`);
    }
}

class Laptop extends Producto {
    constructor(nombre, precio, marca, procesador, pulgadas) {
        super(nombre, precio, marca);
        this.procesador = procesador;
        this.pulgadas = pulgadas;
    }

        descripcion() {
        console.log(`El producto ${this.nombre} de la marca ${this.marca} tiene un precio de ${this.precio}.  Su procesador es de ${this.procesador} y su pantalla es de ${this.pulgadas} pulgadas`);
    }

}

const telefono1 = new Telefono("Teléfono", 450000, "Motorola", 32, 16);
telefono1.descripcion();

const laptop1 = new Laptop("Laptop", 2500000, "Lenovo", "Intel Corei5", 18);
laptop1.descripcion();