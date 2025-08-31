function Person(firstName, lastName) {
    // saat membuat construtor function, maka akan otomatis dibuatkan prototype, misal Person.prototype yang isinya kosong
    // saat kita membuat object dari constructor person, maka otomatis object tersebut akan menjadi turunan dari Person.prototype
    this.firstName = firstName;
    this.lastName = lastName;
    this.sayHello = function (name) {
        console.info(`Hello ${name}, my name is ${this.firstName}`);
    };

    // jika ingin menambahkan method atau atribut lain yang ingin diwariskan ke object turunannya maka kita bisa menambahkannya ke dalam constructor Person, contoh:
    // this.sayBye = function () {
    //     console.info("Good Bye");
    // };
}

// karena saat membuat constructor Person otomatis akan dibuatkan prototype yg akan mewariskan method dan atributnya ke object turunannya maka kita bisa menggunakan cara lain selain langsung menuliskannya ke dalam constructor function seperti di atas, contoh:
// namaConstructor.prototype.namaMethodnya
Person.prototype.sayBye = function () {
    console.info("Good Bye");
};
Person.prototype.run = function () {
    console.info(`${this.firstName}, is running`);
};
// method-method di atas tidak akan langsung masuk ke object(instance object), tetapi akan masuk ke prototype yang berada pada masing-masing object
// olehkarena itu saat memanggil method sayBye, maka akan di cek dulu di instance object, jika tidak ada akan di cek lagi di prototypenya, jika tidak ada akan di cek lagi di atasnya(inheritancenya) yaitu object_prototype, seperti itu terus sampai method tersebut ditemukan
// maka misal jika ada method sayBye di prototype dan ada juga method sayBye di instance objectnya, maka yang akan dipanggil adalah method yang berada di instance object, karena itu yang pertama ditemukan

// ini adalah instance object
const eko = new Person("Eko", "Khannedy");

const fatur = new Person("Fatur", "Rahman");

console.log(eko);
console.log(fatur);

eko.sayBye();
eko.run();
