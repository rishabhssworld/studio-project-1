/* ==========================================================
   index.js: the server (Final Submission)
   Part 3: the data lives in an array.
   Part 4: you replace the array with PostgreSQL.
   Keep the numbered sections. Commit after each one.
   ========================================================== */

/* 1. IMPORTS */
require("dotenv").config();
const express = require("express");
const { Pool, types } = require("pg");
const validateItem = require("./validateItem");

/* 2. APP */
const app = express();

types.setTypeParser(1082, (value) => value);

/* 3. MIDDLEWARE */
app.use((req, res, next) => {
  console.log(req.method + " " + req.path);
  next();
});

app.use(express.static("public"));
app.use(express.json());

/* 4. DATABASE */
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === "true",
});

/* 5. ROUTES */

// Retrieve all selection updates
app.get("/updates", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM updates ORDER BY id");

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Server error. Please try again.",
    });
  }
});

// Add a new selection update
app.post("/updates", async (req, res) => {
  const problem = validateItem(req.body);

  if (problem !== "") {
    return res.status(400).json({ error: problem });
  }

  try {
    const result = await pool.query(
      "INSERT INTO updates (program, stream, date, invitations, cutoffscore, source) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [
        req.body.program,
        req.body.stream.trim(),
        req.body.date,
        req.body.invitations,
        req.body.cutoffscore ?? null,
        req.body.source?.trim() ?? "",
      ],
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Server error. Please try again.",
    });
  }
});

// Remove a selection update
app.delete("/updates/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
    return res.status(400).json({
      error: "The id must be a positive whole number.",
    });
  }

  try {
    await pool.query("DELETE FROM updates WHERE id = $1", [id]);

    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Server error. Please try again.",
    });
  }
});

/* 6. START */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server listening on port " + PORT);
});
