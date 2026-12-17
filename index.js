/* ==========================================================
   index.js: the server (Final Submission)
   Part 3: the data lives in an array.
   Part 4: you replace the array with PostgreSQL.
   Keep the numbered sections. Commit after each one.
   ========================================================== */

/* 1. IMPORTS */
const express = require("express");
const validateItem = require("./validateItem");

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
let items = require("./site/data.json").map((item) => {
  return {
    id: item.id,
    program: item.program,
    stream: item.stream,
    date: item.date,
    invitations: item.invitations,
    cutoffscore: item.cutoffScore,
    source: item.source,
    reviewed: item.reviewed,
  };
});

let nextId = Math.max(0, ...items.map((item) => item.id)) + 1;

/* 5. ROUTES */
app.get("/", (req, res) => {
  res.send("Server is running.");
});

app.get("/updates", (req, res) => {
  res.json(items);
});

app.post("/updates", (req, res) => {
  const problem = validateItem(req.body);

  if (problem !== "") {
    return res.status(400).json({ error: problem });
  }

  const newItem = {
    id: nextId,
    program: req.body.program,
    stream: req.body.stream.trim(),
    date: req.body.date,
    invitations: req.body.invitations,
    cutoffscore: req.body.cutoffscore ?? null,
    source: req.body.source?.trim() ?? "",
    reviewed: false,
  };

  nextId++;
  items.push(newItem);

  res.status(201).json(newItem);
});

app.delete("/updates/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "The id must be a positive whole number.",
    });
  }

  items = items.filter((item) => item.id !== id);

  res.status(204).send();
});

/* 6. START (the port comes from the environment, with a fallback) */
app.listen(3000, () => {
  console.log("Server listening on port 3000");
});
