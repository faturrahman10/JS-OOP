function Employee(name) {
    this.name = name;
}
function Manager(name) {
    this.name = name;
}

// cara melakukan inheritance pada prototype
// yaitu dengan cara membuat object baru dimana proto nya di set sebagai proto yang lain
Manager.prototype = Object.create(Employee.protorype);
// Manager.prototype = Employee.prototype // pewarisan yang salah

Manager.prototype.sayHello = function (name) {
    console.info(`Hello ${name}, my name is Manager ${this.name}`);
};
Employee.prototype.sayHello = function (name) {
    console.info(`Hello ${name}, my name is Employee ${this.name}`);
};

const employee = new Employee("Budi");
employee.sayHello("Joko");

const manager = new Manager("Eko");
manager.sayHello("joko");

console.log(employee);
console.log(manager);
