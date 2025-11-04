class Figura {
    constructor(color) {
        this.color = color;
    }

    area() {
        let areaFigura = 0;
    }
}

class Rectangulo extends Figura {
    constructor(color, base, altura) {
        super(color);
        this.base = base;
        this.altura = altura;
    }
    
    area() {
        this.area = this.base * this.altura;
        console.log(`El área del rectángulo es ${this.area}`)
    }
}

class Circulo extends Figura {
    constructor(color, radio) {
        super(color);
        this.radio = radio;
    }

    area() {
        this.area = this.radio * 3.14;
        console.log(`El área del círculo es ${this.area}`);
    }
}

const rectangulo1 = new Rectangulo("Rojo", 3, 10);
rectangulo1.area();

const circulo1 = new Circulo("Verde", 23);
circulo1.area();