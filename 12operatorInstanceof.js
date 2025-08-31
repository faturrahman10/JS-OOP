class Employee {}

class Manager extends Employee {}

const budi = new Employee();
const eko = new Manager();

console.info(typeof budi);
console.info(typeof eko);

// operator instance object digunakan untuk mengecek apakah suatu instance object tersebut adalah instance object dari class tertentu
// selain mengecek instance dari class tertentu, instanceof juga bisa digunakan unk mengecek apakah instance tertentu adalah turunan dari calss tertentu
// contoh :
console.info(budi instanceof Employee); // true
console.info(budi instanceof Manager); // false

console.info(eko instanceof Employee); // true
console.info(eko instanceof Manager); // true
