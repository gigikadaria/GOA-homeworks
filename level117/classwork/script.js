// API (Application Programming Interface) არის პროგრამირების ინტერფეისი,
// რომელიც საშუალებას აძლევს backend-ს frontend-თან კომუნიკაციის საშვალებას.
// API გამოიყენება მონაცემების მისაღებად, გასაგზავნად და სხვადასხვა სერვისებთან დასაკავშირებლად.
// მისი დანიშნულებაა პროგრამებს შორის ინფორმაციის გაცვლის გამარტივება.


fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })