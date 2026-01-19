// app.js

// Future functionality for search bar (basic example)
document.getElementById('searchBar').addEventListener('input', function (e) {
  const searchTerm = e.target.value.toLowerCase();
  console.log(`Searching for: ${searchTerm}`);
  // You can later filter menu or categories based on this input
  
});
