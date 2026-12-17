/* ==========================================================
   index.js: the server (Final Submission)
   Part 3: the data lives in an array.
   Part 4: you replace the array with PostgreSQL.
   Keep the numbered sections. Commit after each one.
   ========================================================== */

/* 1. IMPORTS */
const express = require("express");

/* 2. APP */
const app = express();

/* 3. MIDDLEWARE (the order matters: top to bottom) */
app.use((req, res, next) => {
  console.log(req.method + " " + req.path);
  next();
});

app.use(express.static("public"));
app.use(express.json());

/* 4. DATA (Part 3 only: a temporary array. Part 4 replaces it) */

/* 5. ROUTES */
app.get("/", (req, res) => {
  res.send("Server is running.");
});

/* 6. START (the port comes from the environment, with a fallback) */
app.listen(3000, () => {
  console.log("Server listening on port 3000");
});
