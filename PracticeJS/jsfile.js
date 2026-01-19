
//                      EASY LEVEL QUESTIONS

//Create a list of movies.

let facouriteMovies =["Inception","Avengers","The matrix"];
console.log(facouriteMovies);

//Add a movie to the end of the list.
let movies = ["Inception","Avengers"];
movies.push("Titanic");
console.log(movies);

//Remove the last item from the list
let moviesfilms = ["Inception","Titanic"];
moviesfilms.pop("Titanic");
console.log(moviesfilms);   // use shift to remove 1st elemets and splice(1,1) to remove middle

//Chnage a value in the list
let sahii = ["Inception","Avengers"];
sahii[1]="Urmish";
console.log(sahii);

//Count the number of items
let hala = ["Inception","Avengers"];
console.log(hala.length);

//Loop thorugh and print all items
let favoriteMovies = ["Inception", "Avengers", "Titanic"];
for (let i = 0; i < favoriteMovies.length; i++) {
  console.log(favoriteMovies[i]);
}

//Join the items to form a single string
let halay = ["Inception", "Avengers", "Titanic"];
let movieList = halay.join(",");
console.log(halay);

//Chcek if an item exists
let haris = ["Inception", "Avengers", "Titanic"];
let hasMovie = haris.includes("Inception");
console.log(hasMovie);  // will return true or false

//Reverse the order of items
let hassan = ["Inception", "Avengers", "Titanic"];
hassan.reverse();
console.log(hassan);


//                            MEDIUM LEVEL QUESTIONS

let myList =["Aple","Ban","Choc"];
let upper = myList.map(myList => myList.toUpperCase());
console.log(upper);

//Filter stucdents based on marks
let marks = [75, 30, 90, 40, 88];
let passed = marks.filter(mark => mark >= 50);
console.log(passed); // [75, 90, 88]

//Find total price
let cart = [1200, 1500, 800, 300];
let total = cart.reduce((sum, price) => sum + price, 0);
console.log("Total Price:", total); // 3800

let tot = cart.reduce((sum,price) => sum+price, 0);
