const age = 20;

const checkAge = new Promise((resolve, reject) => {
    if (age >= 18) {
        resolve("You are an adult");
    } else {
        reject("You are a child");
    }
});

checkAge
    .then(data => console.log(data))
    .catch(err => console.log(err))
    .finally(() => console.log("Goodbye!"));
