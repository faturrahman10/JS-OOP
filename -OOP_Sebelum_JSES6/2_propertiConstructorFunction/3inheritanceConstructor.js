function Employee(firstName) {
    this.firstName = firstName;
    this.sayHello = function (name) {
        console.log(`Hi ${name}, my name is ${this.firstName}`);
    };
}

function Manager(firstName, lastName) {
    // untuk mewariskan constructor, menggunakan cara dibawah
    // namaConstructor.call(this, parameterConstructorBaru)
    // this ditambahkan sebagai parameter pertama saja
    Employee.call(this, firstName);
    this.lastName = lastName;
}

const eko = new Manager("Eko", "Khannedy");
console.info(eko);
