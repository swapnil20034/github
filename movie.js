async function searchMovie() {
    let name = document.getElementById("movie").value;
    
    if (!name) {
        alert("Please enter a movie name");
        return;
    }
    
    let apiKey = "YOUR_API_KEY";

    try {
        let res = await fetch(`https://www.omdbapi.com/?t=${name}&apikey=${apiKey}`);
        let data = await res.json();
        
        if (data.Response === "False") {
            document.getElementById("info").innerHTML = `<p>Movie not found!</p>`;
            return;
        }

        document.getElementById("info").innerHTML = `
            <h3>${data.Title}</h3>
            <p>Year: ${data.Year}</p>
            <p>IMDB Rating: ${data.imdbRating}</p>
            <img src="${data.Poster}">
        `;
    } catch (error) {
        document.getElementById("info").innerHTML = `<p>Error fetching movie data: ${error.message}</p>`;
    }
}
