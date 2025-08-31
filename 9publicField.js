class Customer {
    // public berarti bisa diakses dari class manapun
    // public field
    firstName;
    lastName;
    balance = 0;

    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    sayHello() {}
}

const eko = new Customer("Eko", "Khannedy");
console.info(eko);
