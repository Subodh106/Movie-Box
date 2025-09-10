const input = document.querySelector(".input");
const search = document.querySelector(".search");
const outputArea = document.querySelector(".output-area");
const card = document.querySelector(".card");
const poster = document.querySelector(".poster");
const title = document.querySelector(".title");
const year = document.querySelector(".year");
const type = document.querySelector(".type");
const apikey = "b8a1c6d7";
const spinner = document.querySelector(".spinner");
const spinnerContainer = document.querySelector(".spinner-container")



// for show spinner
// const showSpinner = () => {
//     console.log('show spinner');
//     showSpinner.style.display="flex"
// };

// for hide spinner 
// const hideSpinner =()=>{
//     spinnerContainer.style.display="none"
// }
window.addEventListener("load",()=>{
})

// for showing movies
const ShowMovies = (movies) => {
    const length = movies.Search.length;
    if (movies.Search && movies.Search.length > 0) {
    for (let i = 0; i < length; i++) {
    const card = document.createElement("div");
    card.classList.add("card");

    // inside card
    const posterTitle = document.createElement("div");
    posterTitle.classList.add("poster-title");
    const poster = document.createElement("img");
    poster.classList.add("poster");
    poster.setAttribute("src", movies.Search[i].Poster);

    const box = document.createElement("div");
    box.classList.add("box");

      //inside box

    const title = document.createElement("span");
    title.classList.add("title");
    title.textContent = movies.Search[i].Title;

    const yearType = document.createElement("div");
    yearType.classList.add("year-type");
      // inside year and type

    const year = document.createElement("span");
    year.classList.add("year");
    year.textContent = movies.Search[i].Year;
    const type = document.createElement("span");
    type.classList.add("type");
    type.textContent = movies.Search[i].Type;

    yearType.append(year, type);

    box.append(title, yearType);
    posterTitle.append(poster, box);
    card.append(posterTitle);

    outputArea.append(card);
    }
}else{
    outputArea.textContent = "No result is found";
    }
};
// Search button function
search.addEventListener("click", async () => {

const MovieName = input.value;
if(!MovieName){
    outputArea.textContent= "Please enter a movie name";
    return;
}
outputArea.textContent="";
input.value="";
const movies = await GetMovieDetail(MovieName);

ShowMovies(movies);
});

// Getting movies
const GetMovieDetail = async (movieName) => {
try {
    const response = await fetch(
    `https://www.omdbapi.com/?&apikey=${apikey}&s=${movieName}`
    );
    if (!response.ok) return `Something went wrong`;
    const data = await response.json();
    return data;
    
}
catch(error){
    console.log("error",error)
}
finally{
}

};
// for enter key function
input.addEventListener("keypress", (e) => {
if (e.key === "Enter") {
    search.click();
}
});