class Configuration {
    // static field
    // static field tidak akan bisa diakses LAGSUNG oleh instance object
    // static field hanya milik classnya, bukan milik instance objectnya, makanya tidak bisa langsung di akses langsung oleh instance objectnya
    static name = "Belajar JavaScript OOP";
    static version = 1.0;
    static author = "Eko Kurniawan";
}

const config = new Configuration();
console.info(config);

// mengubah static field
Configuration.author = "Eko Khannedy";

// cara mengakses static field
console.info(Configuration.name);
console.info(Configuration.version);
console.info(Configuration.author);
