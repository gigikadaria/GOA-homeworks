class MathTools {
    #secret = "secretpass";

    squareRoot(num) {
        return Math.sqrt(num);
    }

    power(num1, num2) {
        return num1 ** num2;
    }

    add(num1, num2) {
        return num1 + num2;
    }

    subtract(num1, num2) {
        return num1 - num2;
    }

    multiply(num1, num2) {
        return num1 * num2;
    }

    divide(num1, num2) {
        return num1 / num2;
    }

    checkPassword(password) {
        if (password === this.#secret) {
            return "Access granted!";
        } else {
            return "Access denied!";
        }
    }
}

const math = new MathTools();

console.log(math.squareRoot(25));
console.log(math.power(2, 3));
console.log(math.add(10, 5));
console.log(math.subtract(10, 5));
console.log(math.multiply(10, 5));
console.log(math.divide(10, 5));

console.log(math.checkPassword("secretpass"));
