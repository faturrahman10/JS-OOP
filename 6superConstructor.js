class Employee {
    constructor(firstName) {
        this.firstName = firstName;
    }

    sayHello(name) {
        console.info(`Hello ${name}, my name is employee ${this.name}`);
    }
}

// inheritance
class Manager extends Employee {
    // otomatis akan memiliki constructor dari parentnya

    // tapi jika ingin membuat constructor di class child maka didalam constructornya WAJIB memanggil constructor parentnya
    constructor(firstName, lastName) {
        // wajib memanggil constructor parent dengan menggunakan keyword super
        super(firstName);
        this.lastName = lastName;
    }

    sayHello(name) {
        console.info(`Hello ${name}, my name is manager ${this.firstName} ${this.lastName}`);
    }
}

const budi = new Employee("Budi");
budi.sayHello("Joko");

const eko = new Manager("Eko", "Khannedy");
eko.sayHello("Joko");

console.info(budi);
console.info(eko);
