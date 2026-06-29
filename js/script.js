const movieForm = document.querySelector("form.add")
const movieInput = movieForm.querySelector(".adding__input")
const movieList = document.querySelector(".promo__interactive-list")
const genreList = document.querySelector(".promo__menu-list ul")
const searchInput = document.querySelector(".header__search input")

const banner = document.querySelector(".promo__bg")
const bannerGenre = document.querySelector(".promo__genre")
const bannerTitle = document.querySelector(".promo__title")
const bannerDescr = document.querySelector(".promo__descr")
const bannerRatings = document.querySelector(".promo__ratings")

let api = "http://localhost:3000/movies"
let allMovies = [] 
let selectedGenre = "Фильмы"
let searchString = ""

function renderMovies() {
    movieList.innerHTML = ""

    const filtered = allMovies.filter(movie => {
        const matchesGenre = selectedGenre === "Фильмы" || movie.genre === selectedGenre
        const matchesSearch = movie.title.toLowerCase().includes(searchString.toLowerCase())
        return matchesGenre && matchesSearch
    })

    filtered.forEach(movie => {
        const li = document.createElement("li")
        li.classList.add("promo__interactive-item")
        
        li.textContent = movie.title.toUpperCase()
        li.style.cursor = "pointer"
        
        li.onclick = (e) => {
            if (e.target.classList.contains("delete")) return 

            bannerTitle.textContent = movie.title.toUpperCase()
            bannerGenre.textContent = movie.genre ? movie.genre.toUpperCase() : "ФИЛЬМ"
            bannerDescr.textContent = `РЕЖИССЕР: ${movie.director.toUpperCase()}. ГОД: ${movie.year}`
            
            const imdb = movie.rating ? movie.rating.imdb : "0.0"
            const kino = movie.rating ? movie.rating.kinopoisk : "0.0"
            bannerRatings.innerHTML = `<span>IMDb: ${imdb}</span><span>Кинопоиск: ${kino}</span>`
            
            if (movie.poster) {
                banner.style.backgroundImage = `url("${movie.poster}")`
            }
        }

        const deleteDiv = document.createElement("div")
        deleteDiv.classList.add("delete")
        
        deleteDiv.onclick = () => {
            fetch(api + "/" + movie.id, { method: "DELETE" })
                .then(() => loadData())
        }

        li.append(deleteDiv)
        movieList.append(li)
    })
}

function renderGenres() {
    genreList.innerHTML = ""

    const genres = ["Фильмы"]
    allMovies.forEach(movie => {
        if (movie.genre && !genres.includes(movie.genre)) {
            genres.push(movie.genre)
        }
    })

    genres.forEach(genre => {
        const li = document.createElement("li")
        const a = document.createElement("a")
        a.classList.add("promo__menu-item")
        a.href = "#"
        a.textContent = genre

        if (genre === selectedGenre) {
            a.classList.add("promo__menu-item_active")
        }

        a.onclick = (e) => {
            e.preventDefault()
            selectedGenre = genre
            renderGenres()
            renderMovies()
        }

        li.append(a)
        genreList.append(li)
    })
}

function loadData() {
    fetch(api)
        .then(res => res.json())
        .then(movies => {
            allMovies = movies
            renderGenres()
            renderMovies()
        })
}

loadData()

searchInput.oninput = (e) => {
    searchString = e.target.value
    renderMovies()
}

movieForm.onsubmit = (e) => {
    e.preventDefault()

    if (movieInput.value.trim() === "") return

    const newMovie = {
        title: movieInput.value,
        director: "Неизвестен",
        year: 2026,
        genre: selectedGenre !== "Фильмы" ? selectedGenre : "Sci-Fi",
        rating: { kinopoisk: 0.0, imdb: 0.0 },
        poster: "img/bg.jpg"
    }

    fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMovie)
    })
    .then(() => {
        loadData()
        movieForm.reset()
    })
}