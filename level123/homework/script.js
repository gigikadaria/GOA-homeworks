
class Animal {
    constructor(name) {
        this.name = name;
    }

    makeSound() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
}

const dog = new Dog("Buddy", "German Shepherd");
dog.makeSound();


class MathUtils {
    static calculateArea(radius) {
        return Math.PI * radius ** 2;
    }
}

console.log(MathUtils.calculateArea(5));


class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
}

class Manager extends Employee {
    constructor(name, salary, department) {
        super(name, salary);
        this.department = department;
    }
}

const manager = new Manager("Gigi", 3000, "IT");

console.log(manager.name);
console.log(manager.salary);
console.log(manager.department);


class User {
    constructor(username, score) {
        this.username = username;
        this.score = score;
    }

    static getWinner(user1, user2) {
        if (user1.score > user2.score) {
            return user1.username;
        } else if (user2.score > user1.score) {
            return user2.username;
        } else {
            return "Tie";
        }
    }
}

const user1 = new User("Gigi", 100);
const user2 = new User("Nika", 85);

console.log(User.getWinner(user1, user2));
