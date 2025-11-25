// task5-movies.js
const express = require("express");
const app = express();

let movies = [
  { id: 1, title: "Inception", rating: 9 },
  { id: 2, title: "Interstellar", rating: 8.5 },
  { id: 3, title: "Dangal", rating: 8.4 }
];

app.get("/movies/search", (req, res) => {
  const q = (req.query.title || "").toLowerCase();

  const result = movies.filter(m =>
    m.title.toLowerCase().includes(q)
  );

  res.json(result);
});

app.listen(3004, () => console.log("Task 5 running on port 3004"));
