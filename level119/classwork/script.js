const cont = document.getElementById("cont")

const getBooksData = async () => {
    const api = await fetch("https://greenlitbooks.com/api/v1/books")

    const data = await api.json()

    console.log(data)

    data.books.map((el) => {
        cont.innerHTML += `
            <div>
                <h1>${el.title}</h1>
                <h3>Author ${el.author}</h3>
                <p>${el.subtitle}</p>
            </div>
        `
    })
}

getBooksData()