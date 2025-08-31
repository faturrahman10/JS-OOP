class Person {
    constructor(name) {
        // menambah properti attribute di constructor
        this.name = name;
    }

    sayHello(name) {
        console.info(`Hi ${name}, my name is ${this.name}`);
    }
}

const eko = new Person("Eko");
console.info(eko);
eko.sayHello("Joko");
