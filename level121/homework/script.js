
class Car {
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }

    drive() {
        console.log(`მანქანა ${this.brand} მოძრაობს ${this.speed} კმ/სთ სიჩქარით`);
    }
}

const car = new Car("BMW", 120);
car.drive();


class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }
}

const rectangle = new Rectangle(10, 5);
console.log(rectangle.getArea());


class Student {
    constructor(name, score) {
        this.name = name;
        this.score = score;
    }

    hasPassed() {
        return this.score > 50;
    }
}

const student = new Student("Gigi", 75);
console.log(student.hasPassed());


class PiggyBank {
    constructor() {
        this.balance = 0;
    }

    deposit(amount) {
        this.balance += amount;
    }
}

const piggyBank = new PiggyBank();

piggyBank.deposit(100);
piggyBank.deposit(50);

console.log(piggyBank.balance);
