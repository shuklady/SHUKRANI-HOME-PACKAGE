
// Movie database
const movies = [
    {
        id: 1,
        title: "Inception",
        category: "Sci-Fi",
        year: 2010,
        rating: "8.8",
        image: "inception.jpg",
        description: "A skilled thief enters people's dreams to steal secrets. He receives a difficult mission that could change everything."
    },
    {
        id: 2,
        title: "Interstellar",
        category: "Adventure",
        year: 2014,
        rating: "8.7",
        image: "inter.jpg",
        description: "A group of explorers travels through space searching for a new home for humanity."
    },
    {
        id: 3,
        title: "The Dark Knight",
        category: "Action",
        year: 2008,
        rating: "9.0",
        image: "dark.jpg",
        description: "Batman faces a dangerous criminal who threatens the city of Gotham."
    },
    {
        id: 4,
        title: "Avatar",
        category: "Adventure",
        year: 2009,
        rating: "7.9",
        image: "avatar.jpg",
        description: "A human explorer discovers a beautiful alien world and becomes involved in its struggle."
    },
    {
        id: 5,
        title: "The Matrix",
        category: "Sci-Fi",
        year: 1999,
        rating: "8.7",
        image: "matrix.jpg",
        description: "A computer programmer discovers that the world around him is not what it seems."
    },
    {
        id: 6,
        title: "Titanic",
        category: "Drama",
        year: 1997,
        rating: "7.9",
        image: "titanic.jpg",
        description: "Two young people from different backgrounds fall in love aboard a famous ocean liner."
    },
    {
        id: 7,
        title: "The Hangover",
        category: "Comedy",
        year: 2009,
        rating: "7.7",
        image: "th.jpg",
        description: "Three friends wake up after a wild night and try to discover what happened."
    },
    {
        id: 8,
        title: "Gladiator",
        category: "Action",
        year: 2000,
        rating: "8.5",
        image: "glad.jpg",
        description: "A betrayed Roman general fights for justice and honour."
    }
];

const movieGrid = document.getElementById("movieGrid");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category");
const noResults = document.getElementById("noResults");

const movieModal = document.getElementById("movieModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalRating = document.getElementById("modalRating");
const modalDescription = document.getElementById("modalDescription");

const favoriteButton = document.getElementById("favoriteButton");

let selectedCategory = "All";
let currentMovie = null;
const favorites = new Set();

function displayMovies(movieList) {

    movieGrid.innerHTML = "";

    noResults.hidden = movieList.length !== 0;

    movieList.forEach(movie => {

        const card = document.createElement("div");
        card.className = "movie-card";

        const image = document.createElement("img");
        image.src = movie.image;
        image.alt = movie.title + " movie poster";
        image.loading = "lazy";

        image.onerror = () => {
            image.src = "www.moviebox.com";
        };

        const info = document.createElement("div");
        info.className = "movie-info";

        const title = document.createElement("h3");
        title.textContent = movie.title;

        const category = document.createElement("p");
        category.textContent = movie.category + " | " + movie.year;

        const rating = document.createElement("p");
        rating.className = "rating";
        rating.textContent = "★ " + movie.rating + "/10";

        const button = document.createElement("button");
        button.className = "details-button";
        button.textContent = "View Details";
        button.addEventListener("click", () => openMovie(movie.id));

        info.append(title, category, rating, button);
        card.append(image, info);

        movieGrid.appendChild(card);
    });
}

// Search and category filtering
function filterMovies() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filtered = movies.filter(movie => {

        const matchesSearch =
            movie.title.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            movie.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayMovies(filtered);
}

// Search event
searchInput.addEventListener("input", filterMovies);

// Category events
categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterMovies();
    });
});

// Open movie details
function openMovie(id) {

    const movie = movies.find(item => item.id === id);

    if (!movie) return;

    currentMovie = movie;

    modalImage.src = movie.image;
    modalImage.alt = movie.title + " poster";

    modalTitle.textContent = movie.title;
    modalCategory.textContent =
        movie.category + " | " + movie.year;

    modalRating.textContent =
        "★ Rating: " + movie.rating + "/10";

    modalDescription.textContent = movie.description;

    updateFavoriteButton();

    movieModal.classList.add("show");
}

// Close movie details
closeModal.addEventListener("click", () => {
    movieModal.classList.remove("show");
});

movieModal.addEventListener("click", event => {
    if (event.target === movieModal) {
        movieModal.classList.remove("show");
    }
});

// Close modal with Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        movieModal.classList.remove("show");
    }
});

// Favourite functionality
function updateFavoriteButton() {

    const isFavorite = favorites.has(currentMovie.id);

    favoriteButton.textContent = isFavorite
        ? "♥ Remove from Favourites"
        : "♡ Add to Favourites";
}

favoriteButton.addEventListener("click", () => {

    if (!currentMovie) return;

    if (favorites.has(currentMovie.id)) {
        favorites.delete(currentMovie.id);
    } else {
        favorites.add(currentMovie.id);
    }

    updateFavoriteButton();
});

// Show all movies when website loads
displayMovies(movies);
