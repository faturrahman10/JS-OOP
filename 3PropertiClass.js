class Person {
    constructor(name) {
        // menambah properti attribute di constructor
        this.name = name;
    }
}

const eko = new Person("Eko");
console.info(eko);
console.log(eko.name);
