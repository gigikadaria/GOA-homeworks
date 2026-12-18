// setTimeout() არის JavaScript-ის ფუნქცია რომელიც საშუალებას გვაძლევს
// კოდის შესრულება გარკვეული დროით დავაყოვნოთ.
// დრო მიეთითება მილიწამებში (1000 მილიწამი = 1 წამი).

setTimeout(function() {
    console.log("Info Printed");
}, 3000);

setTimeout(function() {
    console.log("Hello world");
}, 5000);

setTimeout(function() {
    console.log("Group 84");
}, 7000);

setTimeout(function() {
    console.log("Welcome to Async JS!");
}, 1000);

setTimeout(function() {
    console.log("Goodbye BTW");
}, 8000);

//შესრულების თანმიმდევრობა:
// 1. 1 წამში - Welcome to Async JS!
// 2. 3 წამში - Info Printed
// 3. 5 წამში - Hello world
// 4. 7 წამში - Group 84
// 5. 8 წამში - Goodbye BTW

// საბოლოოდ Console-ში ტექსტები გამოჩნდება ამ თანმიმდევრობით:
// Welcome to Async JS!
// Info Printed
// Hello world
// Group 84
// Goodbye BTW