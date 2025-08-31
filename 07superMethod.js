class Shape {
    paint() {
        console.info("Paint Shape");
    }
}

class Circle extends Shape {
    paint() {
        // wajib memanggil method dari super class
        // juga menggunakan keyword super
        super.paint();
        console.info("Paint Circle");
    }
}

const circle = new Circle();
circle.paint();
