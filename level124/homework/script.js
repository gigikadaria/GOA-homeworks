
class Vehicle {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    startEngine() {
        console.log(`${this.brand} engine started`);
    }
}

class Car extends Vehicle {
    constructor(brand, year, fuelType) {
        super(brand, year);
        this.fuelType = fuelType;
    }

    startEngine() {
        console.log(`${this.brand} engine started with ${this.fuelType} fuel`);
    }
}

const car = new Car("BMW", 2024, "Petrol");
car.startEngine();


class TemperatureConverter {
    static celsiusToFahrenheit(celsius) {
        return (celsius * 1.8) + 32;
    }
}

console.log(TemperatureConverter.celsiusToFahrenheit(25));


class Account {
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }
}

class SavingsAccount extends Account {
    constructor(owner, balance, interestRate) {
        super(owner, balance);
        this.interestRate = interestRate;
    }
}

const savings = new SavingsAccount("Gigi", 1000, 5);

console.log(savings);


class Product {
    constructor(title, price) {
        this.title = title;
        this.price = price;
    }

    static getCheaper(product1, product2) {
        if (product1.price < product2.price) {
            return product1.title;
        } else if (product2.price < product1.price) {
            return product2.title;
        } else {
            return "Both products have the same price";
        }
    }
}

const product1 = new Product("Phone", 1000);
const product2 = new Product("Laptop", 2000);

console.log(Product.getCheaper(product1, product2));


class Shape {
    constructor(color) {
        this.color = color;
    }

    describe() {
        console.log(`This shape is ${this.color}`);
    }
}

class Rectangle extends Shape {
    constructor(color, width, height) {
        super(color);
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }
}

const rectangle = new Rectangle("Red", 10, 5);

rectangle.describe();
console.log(rectangle.getArea());
