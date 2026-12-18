// 1. Fetch data from API
fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => {
        console.log(response.status);
        console.log(response.ok);

        return response.json();
    })
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.log(error);
    });
// 2. Asynchronous programming
// Asynchronous programming allows other code to execute
// while waiting for operations like API requests to finish.
// It prevents the program from blocking while waiting for a response.
