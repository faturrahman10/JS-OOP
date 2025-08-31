class Counter {
    // private berarti hanya bisa diakses dari classnya sendiri
    // private field
    #counter = 0;

    increment() {
        this.#counter++;
    }

    decrement() {
        this.#counter--;
    }

    get() {
        return this.#counter;
    }
}

const counter = new Counter();

counter.increment();
counter.increment();
counter.increment();
counter.increment();
counter.increment();

console.info(counter.get());

counter.counter = 100;

console.info(counter);
