const movieForm = document.querySelector("form.add")
const movieInput = movieForm.querySelector(".adding__input")
const movieList = document.querySelector(".promo__interactive-list")

let api = "http://localhost:3000/movies"

function renderMovies() {
    movieList.innerHTML = ""

    fetch(api)
        .then(res => res.json())
        .then(movies => {
            movies.forEach(movie => {
                const li = document.createElement("li")
                li.classList.add("promo__interactive-item")
                li.textContent = movie.title

                const deleteDiv = document.createElement("div")
                deleteDiv.classList.add("delete")
                
                deleteDiv.onclick = () => {
                    fetch(api + "/" + movie.id, { method: "DELETE" })
                        .then(() => renderMovies())
                }

                li.append(deleteDiv)
                movieList.append(li)
            })
        })
}

renderMovies()

movieForm.onsubmit = (e) => {
    e.preventDefault()

    const newMovie = {
        title: movieInput.value
    }

    fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMovie)
    })
    .then(() => {
        renderMovies()
        movieForm.reset()
    })
}