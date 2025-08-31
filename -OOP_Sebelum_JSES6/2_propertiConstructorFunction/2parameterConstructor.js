class Person {
    // menambahkan parameter pada constructor
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
        // method constructor functon
        this.sayHello = function (name) {
            console.info(`Hello ${name}, my name is ${this.firstName}`);
        };
    }
}

const eko = new Person("Eko", "Khannedy");
eko.sayHello("Fatur");

const fatur = new Person("Fatur", "Rahman");
fatur.sayHello("Eko");

console.log(eko);
console.log(fatur);
