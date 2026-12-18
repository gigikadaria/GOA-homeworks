


let money = 15;

let buyTicket = new Promise((resolve, reject) => {
    if (money >= 20) {
        resolve("ბილეთი ნაყიდია!");
    } else {
        reject("თანხა არ გეყოფა");
    }
});

buyTicket
    .then(result => console.log(result))
    .catch(error => console.log(error));




let doneHomework = true;

let homework = new Promise((resolve, reject) => {
    setTimeout(() => {
        if (doneHomework) {
            resolve("გაკვეთილები მომზადებულია, შეგიძლია ითამაშო!");
        } else {
            reject("ჯერ დავალებები უნდა დაწერო");
        }
    }, 2000);
});

homework
    .then(result => console.log(result))
    .catch(error => console.log(error));




let verifyStatus = false;

let checkVerify = new Promise((resolve, reject) => {
    if (verifyStatus) {
        resolve("You are verified");
    } else {
        reject("You are a child");
    }
});

checkVerify
    .then(result => console.log(result))
    .catch(error => console.log(error))
    .finally(() => console.log("Goodbye!"));




console.log("A");

setTimeout(() => {
    console.log("B");
}, 1000);

setTimeout(() => {
    console.log("C");
}, 0);

console.log("D");

