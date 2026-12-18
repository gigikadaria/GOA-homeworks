
// API (Application Programming Interface) არის ინტერფეისი,
// რომლის საშუალებითაც სხვადასხვა პროგრამებს ერთმანეთთან
// კომუნიკაცია და მონაცემების გაცვლა შეუძლიათ.
// API გამოიყენება სერვერიდან ინფორმაციის მისაღებად
// და სერვერზე ინფორმაციის გასაგზავნად.


// async ფუნქციას ასინქრონულს ხდის და აბრუნებს Promise-ს.
// await ელოდება Promise-ის შესრულებას ისე, რომ
// პროგრამის სხვა მოქმედებები არ იბლოკება.


// fetch() გამოიყენება API-ზე მოთხოვნის გასაგზავნად
// და სერვერიდან მონაცემების მისაღებად.
// fetch() აბრუნებს Promise-ს.

async function getEmojis() {
    try {
        const response = await fetch("https://eemojii.com/api/v1/emojis");
        const data = await response.json();

        console.log("Emojis:", data);

        // გამოვიტანოთ მიღებული მონაცემები
        console.log(Object.keys(data));

    } catch (error) {
        console.log("Emoji API Error:", error);
    }
}

getEmojis();

async function getProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();

        data.forEach(product => {
            console.log("ID:", product.id);
            console.log("Title:", product.title);
            console.log("Price:", product.price);
            console.log("Category:", product.category);
            console.log("Description:", product.description);
            console.log("Rating:", product.rating.rate);
        });

    } catch (error) {
        console.log("Products API Error:", error);
    }
}

getProducts();
