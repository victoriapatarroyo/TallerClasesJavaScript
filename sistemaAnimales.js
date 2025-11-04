class Animal {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    emitirSonido() {

    }
}

class Perro extends Animal {
    constructor(nombre, edad) {
        super(nombre, edad);
    }

    emitirSonido(){
        console.log(`El perro ${this.nombre} ladra: Guau guau`);
    }
}

class Gato extends Animal {
    constructor(nombre, edad){
        super(nombre, edad);        
    }

    emitirSonido() {
        console.log(`El gato ${this.nombre} maúlla: Miau miau`);
    }
}

const perro1 = new Perro("Tobi", 6);
perro1.emitirSonido();

const gato1 = new Gato("Lulú", 10);
gato1.emitirSonido();