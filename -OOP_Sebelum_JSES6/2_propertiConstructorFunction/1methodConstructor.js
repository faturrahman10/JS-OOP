class Person {
    constructor() {
        this.firstName = "";
        this.lastName = "";
        // method constructor functon
        this.sayHello = function (name) {
            console.info(`Hello ${name}, my name is ${this.firstName}`);
        };
    }
}

const eko = new Person();
eko.firstName = "Eko";
eko.lastName = "Khannedy";
eko.sayHello("Fatur");

const fatur = new Person();
fatur.firstName = "Fatur";
fatur.lastName = "Rahman";
fatur.sayHello("Eko");

console.log(eko);
console.log(fatur);
