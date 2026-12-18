class Book {
    constructor(title, author, pages) {
        this.title = title
        this.author = author
        this.pages = pages
    }

    getInfo() {
        return "წიგნი '" + this.title + "', ავტორი: " + this.author + ", გვერდები: " + this.pages
    }

    isLong() {
        return this.pages > 300
    }

    updatePages(new_pages) {
        this.pages = new_pages
        return this.pages
    }
}

const book_1 = new Book("ვეფხისტყაოსანი", "შოთა რუსთაველი", 400)

console.log(book_1.getInfo())
console.log(book_1.isLong())

book_1.updatePages(250)

console.log(book_1)