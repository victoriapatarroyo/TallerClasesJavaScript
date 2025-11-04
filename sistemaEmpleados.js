class Empleado {
    constructor(nombre, edad, salarioBase) {
        this.nombre = nombre;
        this.edad = edad;
        this.salarioBase = salarioBase;
    }

    calcularSalario() {
        console.log(`El salario de ${this.nombre} es ${this.salarioBase}`);
    }
}

class Gerente extends Empleado {
    constructor(nombre, edad, salarioBase, bonificacion) {
        super(nombre, edad, salarioBase);
        this.bonificacion = bonificacion;
    }

    calcularSalario() {
        this.salarioBase += this.bonificacion;
        console.log(`El salario de ${this.nombre} es ${this.salarioBase}`);
    }
}

class Desarrollador extends Empleado {
    constructor(nombre, edad, salarioBase, lenguaje) {
        super(nombre, edad, salarioBase);
        this.lenguaje = lenguaje;
    }
}

const gerente1 = new Gerente("Andrés Díaz", 40, 12000000, 2000000);
gerente1.calcularSalario();

const desarrollador1 = new Desarrollador("Victoria Patarroyo", 30, 8000000, "Python");
desarrollador1.calcularSalario();
