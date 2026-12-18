# Studio Project 1, Final Submission and Showcase: Project Notebook



**Student name:** Rishabh Bhutani
**GitHub username:** rishabhssworld
**Project name:** PR Pathway hub
**Live site:** https://pr-pathway-hub.onrender.com
**Repository:** https://github.com/rishabhssworld/studio-project-1

> This notebook is my own individual work. I wrote my own plan, code, tests and reflections. I can explain every line of my code.

---

## Part 0: Set Up and Plan the Work

### 0.1 My repository

```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git status
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean

(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git tag
v0.1.0
v0.2.0

(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git log v0.2.0..HEAD --oneline | wc -l
       2
       
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git log v0.2.0..HEAD --oneline
874a9bf (HEAD -> main, origin/main, origin/HEAD) Refine Milestone 2 code and add explanatory comments
e0ec395 Document final Milestone 2 release evidence
```

### 0.2 My tools

```text

(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % node -v
v26.14.0
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % npm -v
11.21.3
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl --version | head -1
curl 8.7.1 (x86_64-apple-darwin26.0) libcurl/8.7.1 (SecureTransport) LibreSSL/3.3.6 zlib/1.2.12 nghttp2/1.69.0
```

- **Render account created and connected to GitHub:** Yes, I created a Render account using my GitHub account.
- **How I will send test requests (curl, curl.exe or Postman):** I will use curl in my Mac terminal to send and test HTTP requests.

### 0.3 My database platform

- **Platform I chose for development (local PostgreSQL, or the name of a hosted service):** Local PostgreSQL 17
- **How I will run SQL (psql, a GUI such as pgAdmin, or the provider's SQL editor):** Using psql in my Mac terminal
- **Why I chose it (one sentence):** It is free and allows me to develop and test my database locally without an internet connection.

### 0.4 My five issues

> Edit your three open Milestone 2 issues so they become the best-fitting of these five, and create the rest. Every issue gets a specific title.

| Issue | Title (as written on GitHub) | Branch | Pull Request closes it? |
|---|---|---|---|
| Server (Parts 2 and 3) | Build Express server and REST API  | `feature/server-api` | Yes |
| Database (Part 4) | Integrate PostgreSQL database | `feature/database` | Yes |
| Connect (Part 5) | Connect frontend to backend API | `feature/connect-client` | Yes |
| Deploy (Parts 4.9 and 7) | Deploy PR Pathway Hub on Render  | `feature/deploy` | Closed by me, with the live URL in a comment |
| Docs (Part 8) | Complete documentation and final release | `feature/docs-showcase` | Yes |

**Issue numbers:** Server #12 , Database #13 , Connect #14 , Deploy #15 , Docs #16

### 0.5 Starter files

```textwh
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git status --short
?? .env.example
?? README-template.md
?? index.js
?? notebook-final.md
?? schema.sql
?? screenshots/final/
?? seed.sql
?? validateItem.js
```

---

## Part 1: Plan Before You Code

### 1.1 API spec

> One row per request. Use your own plural noun in the paths (for example `/offers`). Write the exact messages now, and use them exactly in the code. The messages for the Add rules are the same ones you wrote in Milestone 2, in the same order.

**My resource name (plural, lower case):** updates

**My resource name (plural, lower case):** updates

| Method and path | What it does | What the browser sends | Success: status and body | Errors: status and exact body |
|---|---|---|---|---|
| GET /updates | Return every selection update | Nothing | 200 — JSON array of all updates | 500 — `{"error":"Server error. Please try again."}` |
| POST /updates | Create one selection update | program, stream, date, invitations, cutoffscore, source | 201 — JSON object containing the newly created update | 400 — `{"error":"Please select a program."}` <br> 400 — `{"error":"Please enter a stream name."}` <br> 400 — `{"error":"Please enter a valid selection date."}` <br> 400 — `{"error":"Please enter a valid number of invitations."}` <br> 400 — `{"error":"Please enter a valid cutoff score."}` <br> 400 — `{"error":"Please enter a valid HTTPS URL."}` <br> 500 — `{"error":"Server error. Please try again."}` |
| DELETE /updates/:id | Remove one selection update | Nothing (the id is in the path) | 204 — No response body | 400 — `{"error":"The id must be a positive whole number."}` <br> 500 — `{"error":"Server error. Please try again."}` |

- **What my server does when DELETE gets an id that does not exist (204 as in Outcome 8, or 404), and why:** Returns 204 because the requested record is already absent.

- **Which fields the form sends, and which fields the database fills in by itself (defaults):** The form sends program, stream, date, invitations, cutoffscore and source. The database generates the id and sets reviewed to false by default.

- **The Remove button text, and the exact message if a remove fails:** "Remove" and "Unable to remove selection update. Please try again later."

- **The exact message when the browser cannot reach the server at all (add, remove and load):** 
  - Add: "Unable to add selection update. Please try again later."
  - Remove: "Unable to remove selection update. Please try again later."
  - Load: "Unable to load selection updates. Please try again later."

### 1.2 Data model

> Step 1: entities. Step 2: attributes, which become columns. Step 3: relationships, which become foreign keys. Use lower-case column names with no spaces, the same as your Milestone 2 field names. If a field name had capital letters (for example `ownerName`), rename it everywhere first.

**Entity I need to remember (one table):** Selection update (`updates`)

| JSON field (Milestone 2) | Column name | SQL type | Constraint or default | Why |
|---|---|---|---|---|
| id | id | SERIAL | PRIMARY KEY | Uniquely identifies each update |
| program | program | TEXT | NOT NULL | Stores the immigration program |
| stream | stream | TEXT | NOT NULL | Stores the immigration stream |
| date | date | DATE | NOT NULL | Stores the selection date |
| invitations | invitations | INTEGER | NOT NULL | Stores the number of invitations issued |
| cutoffScore | cutoffscore | INTEGER | DEFAULT NULL | The cutoff score may not be published |
| source | source | TEXT | NOT NULL DEFAULT '' | Stores the optional source URL |
| reviewed | reviewed | BOOLEAN | NOT NULL DEFAULT false | New updates are not reviewed by default |

**Second entity (on paper, in my own project):** Immigration programs (programs)

**The relationship between the two (one-to-many: which side is "one", which side is "many"):** One-to-many. One immigration program can have many selection updates, but each selection update belongs to one immigration program.

```sql
CREATE TABLE programs (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

-- Foreign key for the updates table:
-- program_id INTEGER REFERENCES programs(id)
```

> The SQL above is the second table's `CREATE TABLE` including the foreign key line. Writing it is required. Building it is a bonus.

### 1.3 Test plan

> Write these BEFORE the code. Keep the same ids when you run them in Part 6. At least 12 API tests, plus the persistence and live tests. Your 15 tests from Milestone 2 (S, F and A) stay in the plan and are re-run in Part 6.

| ID | Layer | Do this | You should see |
|---|---|---|---|
| G1 | API | GET /updates | 200 and a JSON array of all updates |
| G2 | API | GET /updates when the table is empty | 200 and an empty JSON array |
| P1 | API | POST a valid selection update | 201 and the newly created record |
| P2 | API | POST without a program | 400 — Please select a program. |
| P3 | API | POST without a stream | 400 — Please enter a stream name. |
| P4 | API | POST with an invalid date | 400 — Please enter a valid selection date. |
| P5 | API | POST with negative invitations | 400 — Please enter a valid number of invitations. |
| P6 | API | POST with a negative cutoff score | 400 — Please enter a valid cutoff score. |
| P7 | API | POST with an invalid HTTPS URL | 400 — Please enter a valid HTTPS URL. |
| D1 | API | DELETE an existing update | 204 and the record is removed |
| D2 | API | DELETE a nonexistent update | 204 with no response body |
| D3 | API | DELETE /updates/abc | 400 — The id must be a positive whole number. |
| X1 | API | GET /unknown | 404 Not Found |
| R1 | Database | Add an update, restart the server and request the list | The added update is still available |
| R2 | Page | Add an update and reload the page | The added update is still displayed |
| L1 | Live | Run G1, P1 and D1 against the live address | All three requests succeed |
| RM1 | Page | Press Remove on a card | The card disappears and the count updates |
| RM2 | Page | Remove a card while a search is active | The card disappears and the search remains active |
| S1 | Show | Open the Browse Updates page | All selection updates from the server appear |
| S2 | Show | Open the Home page | The three latest selection updates appear |
| S3 | Show | Load the page using a slow internet simulation | Loading selection updates... |
| S4 | Show | Stop the server or block the API request | Unable to load selection updates. Please try again later. |
| S5 | Show | Load the page when the database table is empty | No selection updates available. |
| F1 | Find | Search for OINP | Only matching OINP updates appear |
| F2 | Find | Search for oinp with extra spaces | The same results as F1 appear |
| F3 | Find | Search for Foreign Worker | Only updates matching that stream appear |
| F4 | Find | Search for xyz123 | No selection updates match your search. The result count shows zero matches |
| F5 | Find | Clear the search, select RCIP and search for Sudbury | Only matching Sudbury RCIP updates appear, with the correct result count |
| A1 | Add | Submit without selecting a program | Please select a program. |
| A2 | Add | Enter an empty stream name or only spaces | Please enter a stream name. |
| A3 | Add | Leave the selection date empty | Please enter a valid selection date. |
| A4 | Add | Enter negative or decimal values for invitations | Please enter a valid number of invitations. |
| A5 | Add | Enter valid information and submit the form | A new card appears, the count increases and the form clears |

### 1.4 "Done when" checklists

> Three checks for each issue, copied from your test plan. Paste what you wrote on GitHub.

| Issue | "Done when" (three checks, with test ids) |
|---|---|
| Server #12 | GET returns all updates (G1); POST creates a valid update (P1); DELETE removes an existing update (D1). |
| Database #13 | Updates are retrieved from PostgreSQL (G1); new updates survive a server restart (R1); deleted updates are no longer returned (D1). |
| Connect #14 | All updates appear on the page (S1); valid updates can be added through the form (A5); updates can be removed from the page (RM1). |
| Deploy #15 | Live GET returns 200 (L1/G1); live POST returns 201 (L1/P1); live DELETE returns 204 (L1/D1). |
| Docs #16 | README documents the tested GET endpoint (G1); notebook contains persistence test evidence (R1); README contains the verified live URL (L1). |

---

## Part 2: A Node Project (Outcome 7)

### 2.1 Node is not the browser

```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % node
Welcome to Node.js v26.14.0.
Type ".help" for more information.
> document
Uncaught ReferenceError: document is not defined
> typeof document
'undefined'
> typeof window
'undefined'
> typeof process
'object'
> process.argv.length
1
```
```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % echo 'console.log("Hello from PR Pathway Hub");' > hello.js
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % node hello.js
Hello from PR Pathway Hub
```
```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % node -e 'const fs = require("fs"); const items = JSON.parse(fs.readFileSync("site/data.json", "utf8")); console.log(items.length);'
10
```

- **Where did the console.log text appear, and why is that different from Outcome 5:** The text appeared in the terminal because JavaScript was running in Node.js instead of the browser. In Outcome 5, console.log displayed messages in the browser's Developer Tools console.
- **Why can a Node script read my files, but a script in a web page cannot:** Node.js can access local files using the built-in fs module. Browser JavaScript has restricted access to local files for security reasons.

### 2.2 `.gitignore` first

```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % printf 'node_modules/\n.env\n.DS_Store\n' > .gitignore
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % cat .gitignore
node_modules/
.env
.DS_Store
```
```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git status --short
 M .gitignore
 M notebook-final.md
?? hello.js
?? package-lock.json
?? package.json
```

- **Why does `node_modules/` not belong in Git, and how does a teammate get the packages back:** The node_modules folder contains installed packages and can be very large. A teammate can restore the packages by running npm install.

- **Why does `.env` go in the same file:** The .env file can contain sensitive information, such as database passwords and connection strings. Adding it to .gitignore prevents these secrets from being accidentally committed to GitHub.

### 2.3 package.json and npm

```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % cat package.json
{
  "name": "studio-project-1",
  "version": "1.0.0",
  "description": "**Tagline:** Find and explore Canadian immigration selection updates.",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "repository": {
    "type": "git",
    "url": "git+https://github.com/rishabhssworld/studio-project-1.git"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "bugs": {
    "url": "https://github.com/rishabhssworld/studio-project-1/issues"
  },
  "homepage": "https://github.com/rishabhssworld/studio-project-1#readme",
  "dependencies": {
    "dotenv": "^18.0.10",
    "express": "^5.3.0",
    "pg": "^8.23.1"
  },
  "devDependencies": {
    "nodemon": "^3.1.14"
  }
}
```
```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % ls node_modules | wc -l
     108
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % ls package-lock.json
package-lock.json
```

- **What `package-lock.json` is for:** It records the exact installed versions of packages and their dependencies so other developers can reproduce the same installation.
- **What `npm start` runs, and why it is better than everyone typing the file name:** It runs node index.js. It provides a standard command for starting the application without needing to remember the name of the server file.

### 2.4 My first module

```js
function validateItem(body) {
  if (
    !body ||
    !["Express Entry", "OINP", "RCIP"].includes(body.program)
  ) {
    return "Please select a program.";
  }

  if (typeof body.stream !== "string" || body.stream.trim() === "") {
    return "Please enter a stream name.";
  }

  if (
    typeof body.date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(body.date) ||
    Number.isNaN(Date.parse(body.date)) ||
    new Date(body.date).toISOString().slice(0, 10) !== body.date ||
    body.date.startsWith("0000-")
  ) {
    return "Please enter a valid selection date.";
  }

  if (
    !Number.isInteger(body.invitations) ||
    body.invitations <= 0 ||
    body.invitations > 2147483647
  ) {
    return "Please enter a valid number of invitations.";
  }

  if (
    body.cutoffscore !== null &&
    body.cutoffscore !== undefined &&
    (!Number.isInteger(body.cutoffscore) ||
      body.cutoffscore < 0 ||
      body.cutoffscore > 2147483647)
  ) {
    return "Please enter a valid cutoff score.";
  }

  if (body.source !== "" && body.source !== undefined) {
    try {
      const url = new URL(body.source);

      if (typeof body.source !== "string" || url.protocol !== "https:") {
        return "Please enter a valid HTTPS URL.";
      }
    } catch {
      return "Please enter a valid HTTPS URL.";
    }
  }

  return "";
}

module.exports = validateItem;
```

```text
(four calls of validateItem from the terminal, one for each rule and one good one: the exact output of each)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % node
Welcome to Node.js v26.14.0.
Type ".help" for more information.
> const validateItem = require("./validateItem");
undefined
> const item = {
|   program: "RCIP",
|   stream: "Sudbury - Intake 3",
|   date: "2025-09-15",
|   invitations: 50,
|   cutoffscore: 80,
|   source: "https://investsudbury.ca"
| };
undefined
> validateItem({ ...item, program: "" })
'Please select a program.'
> validateItem({ ...item, stream: "" })
'Please enter a stream name.'
> validateItem({ ...item, date: "invalid" })
'Please enter a valid selection date.'
> validateItem({ ...item, invitations: -5 })
'Please enter a valid number of invitations.'
> validateItem({ ...item, cutoffscore: -10 })
'Please enter a valid cutoff score.'
> validateItem({ ...item, source: "http://example.com" })
'Please enter a valid HTTPS URL.'
> validateItem(item)
''
```
```text
> require("validateItem")
Uncaught Error: Cannot find module 'validateItem'
Require stack:
- <repl>
    at Module._resolveFilename (node:internal/modules/cjs/loader:1603:15)
    at wrapResolveFilename (node:internal/modules/cjs/loader:1145:27)
    at defaultResolveImplForCJSLoading (node:internal/modules/cjs/loader:1169:10)
    at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1196:12)
    at Module._load (node:internal/modules/cjs/loader:1370:5)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.require (node:internal/modules/cjs/loader:1713:12)
    at require (node:internal/modules/helpers:332:16) {
  code: 'MODULE_NOT_FOUND',
  requireStack: [ '<repl>' ]
}
```

- **What the `./` tells Node:** It tells Node to look for the module in the current directory instead of searching for an installed package.

- **Why my validator returns a message and not true or false:** Returning a message tells the user exactly which validation rule failed. An empty string means that all validation rules passed.

```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git log v0.2.0..HEAD --oneline | wc -l
       6
```

---

## Part 3: A Server That Answers (Outcome 8)

### 3.1 Hello Express

- **The address I opened, and what the browser showed:** I opened http://localhost:3000 and the browser displayed "Server is running."
- **What the terminal printed when I opened it:** The server displayed its startup message. Opening the page did not produce a request log because logging middleware had not been added yet.
- **What `req` and `res` are, in one line each:** 
	- req: Represents the incoming HTTP request from the client.
    - res: Allows the server to send an HTTP response back to the client.
 
### 3.2 Middleware

```js
app.use((req, res, next) => {
  console.log(req.method + " " + req.path);
  next();
});

app.use(express.static("public"));
app.use(express.json());
```

- **What the logging middleware prints for a missing page, and why it still prints:** It prints GET /nothing. The logging middleware runs before Express checks for a matching route, so even unsuccessful requests are logged.

- **Why `express.static("public")` and `express.json()` are registered before the routes:** express.static serves frontend files before the route handlers. express.json converts incoming JSON request bodies into JavaScript objects so the route handlers can access them through req.body

### 3.3 Data in memory

```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % node -e "let t = [{ id: 1 }, { id: 2 }]; t = t.filter(x => x.id !== 1); t.push({ id: t.length + 1 }); console.log(JSON.stringify(t))"
[{"id":2},{"id":2}]
```

- **Why I use a `nextId` counter and not `length + 1`:** Using the array length to generate an ID can create duplicate IDs after a record is deleted. The nextId counter keeps increasing whenever a record is added, so each new record receives a unique ID.

### 3.4 to 3.6 My three routes

```js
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
    reviewed: false
  };

  nextId++;
  items.push(newItem);

  res.status(201).json(newItem);
});

app.delete("/updates/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "The id must be a positive whole number."
    });
  }

  items = items.filter((item) => item.id !== id);

  res.status(204).send();
});
```

- **What happened when I took `Number()` away in the delete route, and what the client saw:** The ID remained a string because URL parameters are received as strings. Number.isInteger() returned false, and the server responded with 400 Bad Request and the message "The id must be a positive whole number." The record was not deleted.

### 3.7 Tests with curl (or Postman)

> Paste each command and the answer. Use `-i` so the status line shows.

```text
(G1: the list)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i http://localhost:3000/updates
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 2608
ETag: W/"a30-BhszU4Dl4jB5WRQ0N1yL8Kcalds"
Date: Thu, 17 Dec 2026 01:38:28 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"program":"OINP","stream":"Foreign Worker Stream - Eastern Ontario","date":"2025-12-11","invitations":89,"cutoffscore":54,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":2,"program":"OINP","stream":"Foreign Worker Stream - Northern Ontario","date":"2025-12-11","invitations":29,"cutoffscore":51,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":3,"program":"OINP","stream":"International Student Stream - Eastern Ontario","date":"2025-12-11","invitations":93,"cutoffscore":77,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":4,"program":"OINP","stream":"Foreign Worker Stream - Regional Economic Development through Immigration (REDI)","date":"2025-12-10","invitations":29,"cutoffscore":45,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":5,"program":"OINP","stream":"Foreign Worker Stream - Healthcare & Early Childhood Education","date":"2025-12-10","invitations":398,"cutoffscore":49,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":6,"program":"Express Entry","stream":"French Language Proficiency","date":"2025-10-06","invitations":4500,"cutoffscore":432,"source":"https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=371","reviewed":false},{"id":7,"program":"Express Entry","stream":"French Language Proficiency","date":"2025-03-21","invitations":7500,"cutoffscore":379,"source":"https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=341","reviewed":false},{"id":8,"program":"Express Entry","stream":"Healthcare and Social Services Occupations","date":"2025-05-02","invitations":500,"cutoffscore":510,"source":"https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=345","reviewed":false},{"id":9,"program":"RCIP","stream":"Sudbury - Intake 1","date":"2025-06-27","invitations":66,"cutoffscore":84,"source":"https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/","reviewed":false},{"id":10,"program":"RCIP","stream":"Sudbury - Intake 2","date":"2025-07-18","invitations":77,"cutoffscore":83,"source":"https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/","reviewed":false}]% 
```
```text
(P1: a good POST)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X POST http://localhost:3000/updates \
> -H "Content-Type: application/json" \
> -d '{"program":"RCIP","stream":"Sudbury - Test Intake","date":"2025-09-15","invitations":50,"cutoffscore":80,"source":"https://investsudbury.ca"}'
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 166
ETag: W/"a6-PZiWz0s+t2RhoA3AFOJleWSCIm8"
Date: Thu, 17 Dec 2026 01:39:01 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":11,"program":"RCIP","stream":"Sudbury - Test Intake","date":"2025-09-15","invitations":50,"cutoffscore":80,"source":"https://investsudbury.ca","reviewed":false}%    
```
```text
(P2 to P6: every refused POST, one after the other)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X POST http://localhost:3000/updates -H "Content-Type: application/json" -d '{"program":""}'
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 36
ETag: W/"24-TK7u7iC4dpmiqSnn16gOz0vsMwo"
Date: Thu, 17 Dec 2026 01:39:34 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"Please select a program."}%                                        
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X POST http://localhost:3000/updates -H "Content-Type: application/json" -d '{"program":"RCIP","stream":""}'
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 39
ETag: W/"27-5EuQhCwxFm/P3pS2m1WlVqKbiEI"
Date: Thu, 17 Dec 2026 01:39:39 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"Please enter a stream name."}%                                     
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X POST http://localhost:3000/updates -H "Content-Type: application/json" -d '{"program":"RCIP","stream":"Sudbury","date":"invalid"}'
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 48
ETag: W/"30-CrpdWL+jpU6KGu6bw6h703fMEnc"
Date: Thu, 17 Dec 2026 01:39:44 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"Please enter a valid selection date."}%                            
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X POST http://localhost:3000/updates -H "Content-Type: application/json" -d '{"program":"RCIP","stream":"Sudbury","date":"2025-09-15","invitations":-5}'
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 55
ETag: W/"37-hPynLGgDpydikiH37AW8PtmmXRM"
Date: Thu, 17 Dec 2026 01:39:49 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"Please enter a valid number of invitations."}%                     
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X POST http://localhost:3000/updates -H "Content-Type: application/json" -d '{"program":"RCIP","stream":"Sudbury","date":"2025-09-15","invitations":50,"cutoffscore":-10}'
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 46
ETag: W/"2e-GNq0Zu2w+bpmnfCVIj8pVJw3OpM"
Date: Thu, 17 Dec 2026 01:39:55 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"Please enter a valid cutoff score."}%                              
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X POST http://localhost:3000/updates -H "Content-Type: application/json" -d '{"program":"RCIP","stream":"Sudbury","date":"2025-09-15","invitations":50,"cutoffscore":80,"source":"http://example.com"}'
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 43
ETag: W/"2b-uzWAfcF9oUFYs6diWVTXy2DoiaI"
Date: Thu, 17 Dec 2026 01:39:59 GMT
Connection: keep-alive
Keep-Alive: timeout=5
```
```text
(D1: a DELETE, then the list again)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X DELETE http://localhost:3000/updates/11
HTTP/1.1 204 No Content
X-Powered-By: Express
Date: Thu, 17 Dec 2026 01:40:25 GMT
Connection: keep-alive
Keep-Alive: timeout=5
```
```text
(D2 and D3, and X1: the wrong path)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X DELETE http://localhost:3000/updates/999
HTTP/1.1 204 No Content
X-Powered-By: Express
Date: Thu, 17 Dec 2026 01:40:35 GMT
Connection: keep-alive
Keep-Alive: timeout=5

(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X DELETE http://localhost:3000/updates/abc
HTTP/1.1 400 Bad Request
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 51
ETag: W/"33-RSQTEmAxqAyHuFZA01Oqnl29Ybg"
Date: Thu, 17 Dec 2026 01:40:40 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"error":"The id must be a positive whole number."}%    

(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i http://localhost:3000/unknown
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Security-Policy: default-src 'none'
X-Content-Type-Options: nosniff
Content-Type: text/html; charset=utf-8
Content-Length: 146
Date: Thu, 17 Dec 2026 01:40:45 GMT
Connection: keep-alive
Keep-Alive: timeout=5

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot GET /unknown</pre>
</body>
</html>
```

### 3.8 Query strings

```text
(a request with ?x=1&y=two, and what the terminal printed from req.query)
$ curl "http://localhost:3000/updates?x=1&y=two"

Server terminal:
GET /updates
[Object: null prototype] { x: '1', y: 'two' }
```

- **Where in the request does each of these live: `req.params`, `req.query`, `req.body`:** 
	- req.params: Values inside the URL path, such as the ID in /updates/11.
    - req.query: Values after the question mark in the URL, such as ?x=1&y=two.
    - req.body: Data sent inside the HTTP request body, such as the JSON object in a POST request.

### 3.9 Express serves my Milestone 2 site

- **The address of my page now (no Live Server):** http://localhost:3000
- **What the Network panel showed for the data request, and what is the same and different from Milestone 2:** The Network panel showed a GET request for data.json with status 200 OK. The website still fetches the same JSON data as Milestone 2, but Express now serves the website and its files instead of Live Server

### 3.10 Restart test

- **What I added, what happened after the server restarted, and why:** I added a selection update called "Restart Test" using a POST request. I confirmed that it appeared in the GET response. After stopping and restarting the Node.js server, the record was no longer available because the data was stored in a temporary JavaScript array rather than a persistent database.

```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git log v0.2.0..HEAD --oneline | wc -l
      13
```

---

## Part 4: A Database That Remembers (Outcome 9)

### 4.1 My development database

- **Connection string, with the password and host hidden (keep the shape):** `postgres://USER@HOST:5432/pr_pathway_hub` (local development connection without a password)
- **Proof that .env is ignored:**

```text
(git check-ignore -v .env)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git check-ignore -v .env
.gitignore:12:.env      .env
```

### 4.2 schema.sql

```sql
CREATE TABLE updates (
    id SERIAL PRIMARY KEY,
    program TEXT NOT NULL,
    stream TEXT NOT NULL,
    date DATE NOT NULL,
    invitations INTEGER NOT NULL,
    cutoffscore INTEGER DEFAULT NULL,
    source TEXT NOT NULL DEFAULT '',
    reviewed BOOLEAN NOT NULL DEFAULT false
);
```

```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % "$(brew --prefix postgresql@17)/bin/psql" -P pager=off -d pr_pathway_hub -c "\d updates"
                               Table "public.updates"
   Column    |  Type   | Collation | Nullable |               Default               
-------------+---------+-----------+----------+-------------------------------------
 id          | integer |           | not null | nextval('updates_id_seq'::regclass)
 program     | text    |           | not null | 
 stream      | text    |           | not null | 
 date        | date    |           | not null | 
 invitations | integer |           | not null | 
 cutoffscore | integer |           |          | 
 source      | text    |           | not null | ''::text
 reviewed    | boolean |           | not null | false
Indexes:
    "updates_pkey" PRIMARY KEY, btree (id)

```

### 4.3 seed.sql

```sql
INSERT INTO updates
(program, stream, date, invitations, cutoffscore, source, reviewed)
VALUES
('OINP', 'Foreign Worker Stream - Eastern Ontario', '2025-12-11', 89, 54, 'https://www.ontario.ca/page/invitations-apply-oinp', false),

('OINP', 'Foreign Worker Stream - Northern Ontario', '2025-12-11', 29, 51, 'https://www.ontario.ca/page/invitations-apply-oinp', false),

('OINP', 'International Student Stream - Eastern Ontario', '2025-12-11', 93, 77, 'https://www.ontario.ca/page/invitations-apply-oinp', false),

('OINP', 'Foreign Worker Stream - Regional Economic Development through Immigration (REDI)', '2025-12-10', 29, 45, 'https://www.ontario.ca/page/invitations-apply-oinp', false),

('OINP', 'Foreign Worker Stream - Healthcare & Early Childhood Education', '2025-12-10', 398, 49, 'https://www.ontario.ca/page/invitations-apply-oinp', false),

('Express Entry', 'French Language Proficiency', '2025-10-06', 4500, 432, 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=371', false),

('Express Entry', 'French Language Proficiency', '2025-03-21', 7500, 379, 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=341', false),

('Express Entry', 'Healthcare and Social Services Occupations', '2025-05-02', 500, 510, 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=345', false),

('RCIP', 'Sudbury - Intake 1', '2025-06-27', 66, 84, 'https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/', false),

('RCIP', 'Sudbury - Intake 2', '2025-07-18', 77, 83, 'https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/', false);

```

```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % "$(brew --prefix postgresql@17)/bin/psql" -d pr_pathway_hub -f seed.sql
INSERT 0 10
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % "$(brew --prefix postgresql@17)/bin/psql" -d pr_pathway_hub -c "SELECT count(*) FROM updates;"
 count 
-------
    10
(1 row)

(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % "$(brew --prefix postgresql@17)/bin/psql" -d pr_pathway_hub -c "SELECT id, stream FROM updates WHERE id = 5;"
 id |                             stream                             
----+----------------------------------------------------------------
  5 | Foreign Worker Stream - Healthcare & Early Childhood Education
(1 row)
```

### 4.4 Constraints at work

```text
(the error when you INSERT a row with no value for a NOT NULL column)
pr_pathway_hub=# INSERT INTO updates (stream, date, invitations)
VALUES ('Sudbury', '2025-09-15', 50);
ERROR:  null value in column "program" of relation "updates" violates not-null constraint
DETAIL:  Failing row contains (11, null, Sudbury, 2025-09-15, 50, null, , f).
```
```text
pr_pathway_hub=# INSERT INTO updates (program, stream, date, invitations)
VALUES ('', 'Sudbury', '2025-09-15', 50);
INSERT 0 1
pr_pathway_hub=# DELETE FROM updates WHERE program = '';
DELETE 1
```

- **What NOT NULL stops, and what it does not stop:**  NOT NULL prevents a column from containing a NULL value. However, it does not prevent empty strings or other invalid values.

- **Why I still need validation on the server:** Server-side validation checks whether the values are meaningful and follow the application's rules before inserting them into the database.

### 4.5 Connecting from Node

```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % node -e "require('dotenv').config(); const { Pool } = require('pg'); const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: false }); pool.query('SELECT NOW()').then(r => { console.log(r.rows); pool.end(); })"
◇ injected env (2) from .env
[ { now: 2026-12-17T17:26:02.535Z } ]
```

- **What the dotenv message says when the .env file is missing:** ◇ injected env (0) from .env-missing

### 4.6 My routes with PostgreSQL

```js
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

```

```text
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X POST http://127.0.0.1:3000/updates \
-H "Content-Type: application/json" \
-d "{\"program\":\"RCIP\",\"stream\":\"x'); DROP TABLE updates;--\",\"date\":\"2025-09-15\",\"invitations\":50,\"cutoffscore\":80}"
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 147
ETag: W/"93-Zyhomks28AQ91kRysEFxJCkJTek"
Date: Thu, 17 Dec 2026 17:46:46 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":13,"program":"RCIP","stream":"x'); DROP TABLE updates;--","date":"2025-09-15","invitations":50,"cutoffscore":80,"source":"","reviewed":false}%      
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % "$(brew --prefix postgresql@17)/bin/psql" -d pr_pathway_hub -c "SELECT count(*) FROM updates;"
 count 
-------
    11
(1 row)

(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i http://127.0.0.1:3000/updates

HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 2608
ETag: W/"a30-BhszU4Dl4jB5WRQ0N1yL8Kcalds"
Date: Thu, 17 Dec 2026 17:53:38 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"program":"OINP","stream":"Foreign Worker Stream - Eastern Ontario","date":"2025-12-11","invitations":89,"cutoffscore":54,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":2,"program":"OINP","stream":"Foreign Worker Stream - Northern Ontario","date":"2025-12-11","invitations":29,"cutoffscore":51,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":3,"program":"OINP","stream":"International Student Stream - Eastern Ontario","date":"2025-12-11","invitations":93,"cutoffscore":77,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":4,"program":"OINP","stream":"Foreign Worker Stream - Regional Economic Development through Immigration (REDI)","date":"2025-12-10","invitations":29,"cutoffscore":45,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":5,"program":"OINP","stream":"Foreign Worker Stream - Healthcare & Early Childhood Education","date":"2025-12-10","invitations":398,"cutoffscore":49,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":6,"program":"Express Entry","stream":"French Language Proficiency","date":"2025-10-06","invitations":4500,"cutoffscore":432,"source":"https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=371","reviewed":false},{"id":7,"program":"Express Entry","stream":"French Language Proficiency","date":"2025-03-21","invitations":7500,"cutoffscore":379,"source":"https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=341","reviewed":false},{"id":8,"program":"Express Entry","stream":"Healthcare and Social Services Occupations","date":"2025-05-02","invitations":500,"cutoffscore":510,"source":"https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=345","reviewed":false},{"id":9,"program":"RCIP","stream":"Sudbury - Intake 1","date":"2025-06-27","invitations":66,"cutoffscore":84,"source":"https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/","reviewed":false},{"id":10,"program":"RCIP","stream":"Sudbury - Intake 2","date":"2025-07-18","invitations":77,"cutoffscore":83,"source":"https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/","reviewed":false}]%         
(base) rishabhbhutani@RISH
```

- **What a parameterized query is, and what SQL injection would have done without it:** A parameterized query separates the SQL command from user-provided values using placeholders such as $1 and $2. Without proper parameterization, malicious input could change the SQL command and potentially damage the database.

- **Why `RETURNING *`, why `result.rows[0]`, and why `ORDER BY id`:** 
	- RETURNING * returns all columns of the newly inserted record.
  	- result.rows[0] retrieves the first record from the returned array.
  	- ORDER BY id ensures records are returned in a consistent order.

### 4.7 Persistence

- **What I added, what I did to the server, and what the list showed afterwards. How is this different from 3.10:** I added a selection update called "Persistence Test" using a POST request. The server returned 201 Created with ID 14. After restarting the server, the GET request still returned the newly added record. Unlike Part 3.10, the data is now stored permanently in PostgreSQL instead of a temporary JavaScript array.

### 4.8 Port and Pull Request

```text
(PORT=4000 npm start   or the Windows form: the line that proves the port comes from the environment)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % PORT=4000 npm start

> studio-project-1@1.0.0 start
> node index.js

◇ injected env (2) from .env
Server listening on port 4000
```

- **The Pull Request link, and the line in it that closes the Database issue:** https://github.com/rishabhssworld/studio-project-1/pull/19 — Closes #13

```text
(git log v0.2.0..HEAD --oneline | wc -l   after the merge of feature/database: expect about 20)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git log v0.2.0..HEAD --oneline | wc -l
      19
```

### 4.9 My first deploy

- **Where my production database lives (Render PostgreSQL), its region, the date I created it, and the date it expires (30 days later):** Render PostgreSQL, Virginia (US East). Created on December 17, 2026, and expires on January 16, 2027.
- **Which address the web service uses, and which one I used from my computer to run my SQL files (internal or external), and why:** The Render web service uses the Internal Database URL to connect through Render's private network. I used the External Database URL from my Mac to execute schema.sql and seed.sql.
- **The names of the settings in the Render dashboard (names only, no values), and whether I needed DATABASE_SSL:** DATABASE_URL and DATABASE_SSL. DATABASE_SSL was set to false for the internal connection.

```text
$ read -r -s RENDER_DATABASE_URL
(External Database URL entered privately)

$ PGSSLMODE=require "$(brew --prefix postgresql@17)/bin/psql" "$RENDER_DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f schema.sql -f seed.sql

CREATE TABLE
INSERT 0 10

$ PGSSLMODE=require "$(brew --prefix postgresql@17)/bin/psql" "$RENDER_DATABASE_URL" -c "SELECT count(*) FROM updates;"

 count
-------
    10
(1 row)

$ unset RENDER_DATABASE_URL
```

```text
$ curl -i https://pr-pathway-hub.onrender.com/updates

HTTP/2 200
content-type: application/json; charset=utf-8

[{"id":1,"program":"OINP","stream":"Foreign Worker Stream - Eastern Ontario","date":"2025-12-11","invitations":89,"cutoffscore":54,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false}, ...]
```

- **Anything that went wrong on the first deploy, how I found out, and the fix (or "nothing"):** Nothing. The initial Render deployment was successful. I verified it by sending a GET request using curl, which returned HTTP status 200 and all 10 selection updates from the production database.

---

## Part 5: Connect the Page to the Server (Outcome 10)

### 5.1 Load from the server

```js
async function loadItems() {
  listStatus.textContent = "Loading selection updates...";

  try {
    const response = await fetch("/updates");

    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }

    items = await response.json();

    items.sort((a, b) => b.date.localeCompare(a.date));

    populateStreams();
    filterItems();

    const params = new URLSearchParams(window.location.search); //URLSearchParams() allows JavaScript to read the parameters
    //window.location.search to get the query string from the current URL and URLSearchParams to read its parameters
    const program = params.get("program"); // get() method returns the first value associated with the given search parameter.

    if (["Express Entry", "OINP", "RCIP"].includes(program)) {
      programSelect.value = program;
    }

    if (items.length === 0) {
      listStatus.textContent = "No selection updates available.";
    } else {
      listStatus.textContent = "";
    }
  } catch (error) {
    console.error(error);
    listStatus.textContent =
      "Unable to load selection updates. Please try again later.";
  }
}
```

- **The request the Network panel now shows (method, path, status, type):** GET /updates, 200 OK, application/json (fetch).

- **Why the path is `/items`-style and not a full address with localhost:** A relative URL works on both the local development server and the deployed Render website without changing the code
- **Proof that no script still asks for the old data file:**

```text
(grep -n "data.json" public/*.js   should print nothing)
it didn't print anything
```

### 5.2 Add through the server

```js
addForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  formMessage.textContent = "";

  const program = addProgram.value;
  const stream = addStream.value.trim();
  const date = addDate.value;
  const invitationsText = addInvitations.value.trim();
  const invitations = Number(invitationsText);
  const scoreText = addScore.value.trim();
  const cutoffScore = scoreText === "" ? null : Number(scoreText);
  const source = addSource.value.trim();

  if (program === "") {
    showError(addProgram, "Please select a program.");
    return;
  }

  if (stream === "") {
    showError(addStream, "Please enter a stream name.");
    return;
  }

  if (date === "" || !addDate.validity.valid) {
    showError(addDate, "Please enter a valid selection date.");
    return;
  }

  if (
    invitationsText === "" ||
    !Number.isInteger(invitations) ||
    invitations <= 0
  ) {
    showError(addInvitations, "Please enter a valid number of invitations.");
    return;
  }

  if (
    addScore.validity.badInput ||
    (cutoffScore !== null &&
      (!Number.isInteger(cutoffScore) || cutoffScore < 0))
  ) {
    showError(addScore, "Please enter a valid cutoff score.");
    return;
  }

  if (source !== "") {
    try {
      const url = new URL(source);

      if (url.protocol !== "https:") {
        throw new Error("Invalid protocol");
      }
    } catch {
      showError(addSource, "Please enter a valid HTTPS URL.");
      return;
    }
  }

  const newItem = {
    program: program,
    stream: stream,
    date: date,
    invitations: invitations,
    cutoffscore: cutoffScore,
    source: source,
  };

  try {
    const response = await fetch("/updates", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newItem),
    });

    const data = await response.json();

    if (response.status !== 201) {
      formMessage.textContent = data.error;
      return;
    }

    items.push(data);
    items.sort((a, b) => b.date.localeCompare(a.date));

    const previousStream = streamSelect.value;

    populateStreams();
    streamSelect.value = previousStream;
    filterItems();

    addForm.reset();
    formMessage.textContent = "";
    addProgram.focus();
  } catch (error) {
    console.error(error);
    formMessage.textContent =
      "Unable to add selection update. Please try again later.";
  }
});
```

- **Why the page checks the form AND the server checks it again:** Browser validation provides immediate feedback to the user. Server-side validation prevents invalid data from entering the database even if someone bypasses the browser checks.
- **Where the new item's id comes from now:** PostgreSQL automatically generates the ID using the SERIAL primary key. The server returns the newly created record to the browser.
- **What the form shows when the server refuses (I tested it with the browser checks off, or with curl):** I entered 2147483648 as the number of invitations. The server rejected the value with a 400 Bad Request response, and the form displayed "Please enter a valid number of invitations." No invalid record was added to the database.

### 5.3 Remove

```js
const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.classList.add("btn");
  removeButton.textContent = "Remove";

  removeButton.addEventListener("click", async () => {
    try {
      const response = await fetch("/updates/" + item.id, {
        method: "DELETE",
      });

      if (response.status !== 204) {
        throw new Error("Remove failed");
      }

      items = items.filter((current) => current.id !== item.id);

      const previousStream = streamSelect.value;

      populateStreams();
      streamSelect.value = previousStream;
      filterItems();
    } catch (error) {
      console.error(error);
      listStatus.textContent =
        "Unable to remove selection update. Please try again later.";
    }
  });

  card.appendChild(removeButton);

  li.appendChild(card);
  return li;
}
```

- **Why the page checks the status code 204, and what it does if it is something else:** Status 204 confirms that the server successfully handled the DELETE request. The page then removes the record from the local array and updates the displayed cards. If the status is different, the page displays an error message and keeps the record.

### 5.4 Mark (still only in the browser)

- **What happens to a mark after I reload, and why:** The review status returns to "Not reviewed" after refreshing because it is changed only in the browser's JavaScript array and is not updated in PostgreSQL.
- **Where this limitation appears in my README, and what the fix would be:** I will document this under Known Limitations in the README. A future improvement would be to implement a PATCH API route that updates the reviewed column in the database.

### 5.5 Trace one click through every layer

> Fill in the file and line (or the screenshot name) where each step happens in YOUR project.

| Step | What happens | Built in | Where in my project |
|---|---|---|---|
| 1 | The submit event fires and preventDefault() stops the reload | 5.3 | public/app.js, lines 269–270 |
| 2 | The values are read and checked in the browser | 5.1, 5.2 | public/app.js, lines 274–338 |
| 3 | fetch sends a POST request | 6.2, 10.1 | public/app.js, line 339 |
| 4 | The request travels the network (method, path, headers, body) | 1.1 | public/app.js, lines 339–345; browser Network panel |
| 5 | Middleware runs in order: log, then express.json() | 8.2 | index.js, lines 21 and 26 |
| 6 | The route handler runs and the server checks the data | 8.1, 7.3 | index.js, lines 51–52; validateItem.js |
| 7 | pool.query runs an INSERT against PostgreSQL | 9.2 | index.js, lines 59–60 |
| 8 | The database makes the id and returns the row | 9.1 | schema.sql (SERIAL PRIMARY KEY); index.js, line 60 (RETURNING *) |
| 9 | Express answers 201 with the new row as JSON | 8.4 | index.js, line 71 |
| 10 | The fetch Promise resolves and the body is parsed | 6.2, 6.3 | public/app.js, lines 339 and 347 |
| 11 | The card is built and appears, with no reload | 5.2 | public/app.js, lines 354 and 361; buildCard() at line 31 and renderItems() at line 138 |

```text
(the terminal lines from the server for one add, in order)
```

### 5.6 Pull Request

```text
(git log v0.2.0..HEAD --oneline | wc -l   after the merge of feature/connect-client: expect about 26)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git log v0.2.0..HEAD --oneline | wc -l
      25
```

---

## Part 6: Test, Break and Debug

### 6.1 Test results

> Run every test from your plan (1.3), and your 15 tests from Milestone 2. Mark Pass or Fail. A failure that you found and fixed is a good sign.

| ID | Pass or fail | If fail: what was wrong, and the commit that fixed it |
|---|---|---|
| G1 | Pass | HTTP 200, all records returned |
| G2 | Pass | Empty test database returned an empty list |
| P1 | Pass | HTTP 201, new record created |
| P2 | Pass | HTTP 400, missing program rejected |
| P3 | Pass | HTTP 400, empty stream rejected |
| P4 | Pass | HTTP 400, invalid date rejected |
| P5 | Pass | HTTP 400, invalid invitations rejected |
| P6 | Pass | HTTP 400, invalid cutoff score rejected |
| P7 | Pass | HTTP 400, invalid HTTPS URL rejected |
| D1 | Pass | HTTP 204, record removed |
| D2 | Pass | HTTP 204, nonexistent ID handled |
| D3 | Pass | HTTP 400, invalid ID rejected |
| X1 | Pass | HTTP 404, unknown endpoint |
| R1 | Pass | Record survived server restart (Part 4.7) |
| R2 | Pass | Record remained after refreshing the page |
| L1 | Pass | Live GET 200, POST 201 and DELETE 204 |
| RM1 | Pass | Card removed and count updated |
| RM2 | Pass | Card removed while search remained active |

| Milestone 2 tests | Pass or fail | Notes |
|---|---|---|
| S1 to S5 (Show) | Pass | Records, latest updates, loading message, error message and empty-list message worked correctly. |
| F1 to F5 (Find) | Pass | Search, case-insensitive search, program filters and no-match message worked correctly. |
| A1 to A5 (Add) | Pass | Invalid submissions were rejected and valid submissions were successfully stored. |

### 6.2 Status codes

| Request | Status I saw | Where I read it (curl, Network panel or terminal) | What it tells me about where to look |
|---|---|---|---|
| A good GET | 200 OK | curl | The request and database retrieval succeeded |
| A good POST | 201 Created | curl | A new record was successfully created |
| A refused POST | 400 Bad Request | curl | The submitted data failed validation |
| A good DELETE | 204 No Content | curl | The deletion request succeeded |
| A wrong path | 404 Not Found | curl | The requested route does not exist |
| A request while the database is unreachable | 500 Internal Server Error | Browser DevTools | The server received the request, but failed to connect to PostgreSQL |

### 6.3 Break it on purpose

> Do this on a scratch branch called `experiment/break-it`. Never merge it. Delete it when you are done.

| Break | What I predicted | What the page showed | What the Network panel showed | What the terminal showed | Layer where the bug lives | Fix |
|---|---|---|---|---|---|---|
| (a) `fetch("/item")` (a missing letter) | Request will fail with 404 | Unable to load selection updates. Please try again later. | 404 Not Found | GET /update | Frontend | Correct the path to /updates |
| (b) `express.json()` moved below the routes | Valid POST will be rejected | Please select a program. | 400 Bad Request | POST /updates | Server middleware | Move express.json() back above the routes |
| (c) No `return` after the 400 | Server will continue executing and insert invalid data | Invalid record appeared in the database despite the error response | curl returned 400 Bad Request | POST /updates and ERR_HTTP_HEADERS_SENT | Server route | Restore return before res.status(400) |
| (d) A wrong database address in `.env` | Database connection will fail | Unable to load selection updates. Please try again later. | 500 Internal Server Error | Check the database connection error in the terminal | Database connection | Restore the correct database URL and port |

- **For break (c): what was in my database afterwards, and the SQL that found it:** An invalid record with ID 18, an empty program and the stream "Break C temporary" was inserted. I found it using SELECT id, program, stream FROM updates WHERE stream = 'Break C temporary';

### 6.4 My debug card

> Five steps, in order, that I follow when "something does not work". Write them in my own words, for MY project, naming the exact tools.

1. Reproduce the problem in the browser and check the Console for JavaScript errors.
2. Open the Network panel and inspect the request URL, method, status code and response.
3. Send the same request using curl to check whether the problem exists without the frontend.
4. Check the Express terminal logs, middleware order and request body.
5. Use psql to verify the database connection and confirm whether the record exists.

- **Which single check splits the problem in half, and why:** Testing the API directly with curl. If the API works, the problem is likely in the frontend. If it fails, I can investigate the server or database.

```text
(the terminal line from console.log(req.body) in my POST route, before I removed it)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % PORT=3000 npm start

> studio-project-1@1.0.0 start
> node index.js

◇ injected env (2) from .env
Server listening on port 3000
POST /updates
{ program: '' }
```

### 6.5 Bug log

> At least one real bug that you did not plan, found while testing. Write "none" only if you truly found none, and say how you looked.

| # | What I saw | Layer | How I isolated it | Cause | Fix |
|---|---|---|---|---|---|
| 1 | The Add form incorrectly stated that new records were temporary | Frontend HTML | Inspected the page after confirming persistence | Description was left over from Milestone 2 | Updated the HTML text to reflect permanent PostgreSQL storage |

### 6.6 My Milestone 1 success criteria, re-checked

| Success criterion (copy from Milestone 1) | Met? | Evidence (a number, a time, a status code, a Console or SQL line) |
|---|---|---|
| 1. At least four out of five test users can find a selected stream’s requirements and official-source link within one minute. | Partially verified | Stream searching and official-source links are available. Five-user timed testing was not repeated for the final submission. |
| 2. At least four out of five test users can find the latest recorded selection update for a chosen stream within three clicks from the Home page. | Partially verified | Test S2 confirmed that the Home page displays the three latest updates. Tests F1–F5 confirmed that searching and filtering work. Five-user testing was not repeated. |
| 3. For the first supported points calculator, all five prepared test cases produce the expected total and category breakdown calculated from the official scoring criteria. | Not verified | The final submission focused on full-stack integration, database persistence and deployment. The five calculator test cases were not rerun. |

### 6.7 Quality re-check

- [ ] The live-region attributes from Milestone 2 are still in place (`aria-live` on the status, count, no-match and tally lines; `role="alert"` on the form message)
- [ ] A refusal that comes from the server is shown in the form message line
- [ ] Both pages still have a `<noscript>` message
- [ ] No sideways page scroll at 375px
- [ ] No red messages in the browser Console during normal use
- [ ] Both pages validate (HTML)

```text
(the browser code scan from step 6.7: every command should print nothing)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % grep -n "innerHTML" public/*.js
grep -nE '[^=!]==[^=]' public/*.js
grep -n "var " public/*.js
grep -n "alert(" public/*.js
grep -n "onclick" public/*.html
grep -nE 'localStorage|sessionStorage|document.cookie' public/*.js
grep -nE 'localhost|data.json' public/*.js public/*.html
grep -nE 'important|style=' public/*.css public/*.html
grep -n "console.log" public/*.js
```
```text
(the server code scan from step 6.7: every command should print nothing)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % grep -nE 'aria-live|role="alert"|noscript' public/*.html
public/index.html:22:      <noscript>
public/index.html:27:      </noscript>
public/index.html:82:        <p id="latest-status" aria-live="polite"></p>
public/updates.html:22:      <noscript>
public/updates.html:27:      </noscript>
public/updates.html:90:          <p id="list-status" aria-live="polite"></p>
public/updates.html:91:          <p id="result-count" aria-live="polite"></p>
public/updates.html:92:          <p id="tally" aria-live="polite"></p>
public/updates.html:94:          <p id="no-results" class="hidden" aria-live="polite">
public/updates.html:149:            <p id="form-message" class="message" role="alert"></p>
```

- **375px:** Both pages display correctly on mobile without horizontal scrolling. Buttons remain usable.
- **800px:** The layout adjusts correctly to tablet width without clipping.
- **1280px:** Both pages display correctly at desktop width with no horizontal overflow.

> Embed your screenshots: `screenshots/final/home-validation.png`, `screenshots/final/core-validation.png`.

![Home page HTML validation](screenshots/final/home-validation.png)

![Browse Updates HTML validation](screenshots/final/core-validation.png)

---

## Part 7: Deploy and Verify (Outcome 11)

### 7.1 Checks before the final deploy

```text
(PORT=4000 npm start   or the Windows form: the line that proves the server still listens on the port from the environment)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % PORT=4000 npm start

> studio-project-1@1.0.0 start
> node index.js

◇ injected env (2) from .env
Server listening on port 4000
```
```text
$ npm ls --depth=0

├── dotenv@18.0.10
├── express@5.3.0
├── nodemon@3.1.11
└── pg@8.23.1
```

| Check | Done? | Evidence |
|---|---|---|
| The port comes from process.env.PORT, with a fallback | Yes | index.js uses process.env.PORT with 3000 as the fallback |
| Every secret has a name in .env.example, and no value in Git | Yes | DATABASE_URL and DATABASE_SSL are documented; .env is ignored by Git |
| package.json lists every package, and npm start works | Yes | npm ls --depth=0 lists Express, pg, dotenv and Nodemon |
| No localhost address in any file the browser loads | Yes | The browser code scan in Part 6.7 returned no matches |

### 7.2 Production database is up to date

- **Did schema.sql change after 4.9? What did I run, and what does SELECT count(*) show now:** No, the database schema has not changed since the initial deployment. I connected using the External Database URL and executed SELECT count(*) FROM updates; The result was 10 records, confirming that all original records are present and the temporary test records have been removed.

### 7.3 The web service shows the finished project

| Setting | My value |
|---|---|
| Repository and branch | rishabhssworld/studio-project-1, main |
| Build command | npm ci |
| Start command | npm start |
| Environment variable names (never the values) | DATABASE_URL, DATABASE_SSL |

- **Live address:** https://pr-pathway-hub.onrender.com

- **The deploy that started when I merged the Connect Pull Request: did it finish without errors:** Yes. The Render Deploys page shows that the updated application was successfully deployed. The live API returned HTTP 200, confirming that the deployed server is working.

### 7.4 Verified live

```text
(curl -i of the live GET: status and the first line of the body)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i https://pr-pathway-hub.onrender.com/updates
HTTP/2 200 
date: Fri, 18 Dec 2026 03:06:16 GMT
content-type: application/json; charset=utf-8
etag: W/"a30-BhszU4Dl4jB5WRQ0N1yL8Kcalds"
rndr-id: 1c6933ec-7b10-4ce8
server: cloudflare
vary: Accept-Encoding
x-powered-by: Express
x-render-origin-server: Render
cf-cache-status: DYNAMIC
cf-ray: a6baf3127dd037d0-YYZ
alt-svc: h3=":443"; ma=86400

[{"id":1,"program":"OINP","stream":"Foreign Worker Stream - Eastern Ontario","date":"2025-12-11","invitations":89,"cutoffscore":54,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":2,"program":"OINP","stream":"Foreign Worker Stream - Northern Ontario","date":"2025-12-11","invitations":29,"cutoffscore":51,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":3,"program":"OINP","stream":"International Student Stream - Eastern Ontario","date":"2025-12-11","invitations":93,"cutoffscore":77,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":4,"program":"OINP","stream":"Foreign Worker Stream - Regional Economic Development through Immigration (REDI)","date":"2025-12-10","invitations":29,"cutoffscore":45,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":5,"program":"OINP","stream":"Foreign Worker Stream - Healthcare & Early Childhood Education","date":"2025-12-10","invitations":398,"cutoffscore":49,"source":"https://www.ontario.ca/page/invitations-apply-oinp","reviewed":false},{"id":6,"program":"Express Entry","stream":"French Language Proficiency","date":"2025-10-06","invitations":4500,"cutoffscore":432,"source":"https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=371","reviewed":false},{"id":7,"program":"Express Entry","stream":"French Language Proficiency","date":"2025-03-21","invitations":7500,"cutoffscore":379,"source":"https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=341","reviewed":false},{"id":8,"program":"Express Entry","stream":"Healthcare and Social Services Occupations","date":"2025-05-02","invitations":500,"cutoffscore":510,"source":"https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=345","reviewed":false},{"id":9,"program":"RCIP","stream":"Sudbury - Intake 1","date":"2025-06-27","invitations":66,"cutoffscore":84,"source":"https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/","reviewed":false},{"id":10,"program":"RCIP","stream":"Sudbury - Intake 2","date":"2025-07-18","invitations":77,"cutoffscore":83,"source":"https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/","reviewed":false}]%         
(base) rishabh
```
```text
(curl -i of a live POST, then a live DELETE of that same item)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X POST https://pr-pathway-hub.onrender.com/updates \
-H "Content-Type: application/json" \
-d '{"program":"RCIP","stream":"Temporary Live API Test","date":"2025-09-15","invitations":50,"cutoffscore":80}'
HTTP/2 201 
date: Fri, 18 Dec 2026 00:59:51 GMT
content-type: application/json; charset=utf-8
cf-cache-status: DYNAMIC
etag: W/"90-DQqN45lxAXxzuS8d2OapP6Py1X4"
rndr-id: c18ce4d8-c562-4e34
server: cloudflare
vary: Accept-Encoding
x-powered-by: Express
x-render-origin-server: Render
cf-ray: a6ba3a307c3dab5d-YYZ
alt-svc: h3=":443"; ma=86400

{"id":11,"program":"RCIP","stream":"Temporary Live API Test","date":"2025-09-15","invitations":50,"cutoffscore":80,"source":"","reviewed":false}%                                                                                 
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % curl -i -X DELETE https://pr-pathway-hub.onrender.com/updates/11
HTTP/2 204 
date: Fri, 18 Dec 2026 01:00:32 GMT
rndr-id: d174e0b6-7849-45a4
server: cloudflare
x-powered-by: Express
x-render-origin-server: Render
cf-cache-status: DYNAMIC
cf-ray: a6ba3b306a14ac75-YYZ
alt-svc: h3=":443"; ma=86400
```

- **What I did in the browser on the live site (load, search, add, remove, reload), and what I saw:** I opened the live website and verified that the selection updates loaded successfully. I searched for OINP and confirmed that only matching records appeared. I added a temporary RCIP selection update and refreshed the page. The record remained available, confirming database persistence. I then removed the record and refreshed the page again. The deleted record did not reappear.
- **The log line on the Render dashboard for my own request (copy the line):** 10:06:16 PM [d8gwz] GET /updates

> Screenshots: `screenshots/final/live-home-1280.png`, `screenshots/final/live-core-375.png`, `screenshots/final/live-core-1280.png`, `screenshots/final/render-log.png`.

### 7.5 Cold start and failures

- **How many seconds the first request took after the service had been idle:** The first request after inactivity took 22.450113 seconds and returned HTTP 200. In comparison, a warm request took 0.180173 seconds. The longer response time is consistent with Render restarting the free web service after inactivity.
- **Any deployment failure I met (build failure, crash on start, 502 or 503), what the log said, and how I fixed it. Write "none" and say how you checked if you had none:** None. I checked the Render deployment logs and confirmed that the Express server started successfully on port 10000. I also tested the live GET, POST and DELETE endpoints using curl and received HTTP 200, 201 and 204 respectively.

### 7.6 Plan B (only if something did not work)

> Fill this in only after one honest, documented attempt. Do not leave it to the last hour.

- **Which Plan B I used (B-1 another hosted PostgreSQL, B-2 no database, B-3 live site not working), or "none":** None. Both the web service and PostgreSQL database were successfully deployed on Render.

- **What I tried, in order:** Not applicable. The original deployment plan worked successfully.
- **The exact error from the deploy log:** None. The deployment logs confirmed that the server started successfully on port 10000.
- **What I will show instead in the showcase:** Not applicable. I will demonstrate the live Render website, including searching, adding and removing selection updates, and database persistence after refreshing the page.

---

## Part 8: Document and Ship (Outcome 12)

### 8.1 README

- **README link:**  https://github.com/rishabhssworld/studio-project-1/blob/main/README.md
- **Proof that the "Running Locally" steps work from a clean clone (what I ran and what I saw):** I cloned the GitHub repository into a temporary directory and ran npm ci, which installed 108 packages with zero vulnerabilities. I created a separate PostgreSQL database named pr_pathway_hub_clean and executed schema.sql and seed.sql. The database contained 10 starting records. I created a .env file with the local database connection and started the server using npm start on port 4002 to avoid conflicts with my existing server. Both the Home and Browse Updates pages loaded successfully, and GET /updates returned HTTP 200. This confirmed that the application can run from a clean clone without relying on my original project files or database.

### 8.2 Future Work as issues

> At least three open issues, one for each item in the README's Future Work list. Say what already exists in the project to build on.

| Issue | Title | Which bucket from Milestone 1 (Should, Could or Won't) | What already exists to build on |
|---|---|---|---|
| [#21](https://github.com/rishabhssworld/studio-project-1/issues/21) | Display when pathway information was last checked | Should | PostgreSQL updates table, official-source links and dynamic selection update cards. |
| [#22](https://github.com/rishabhssworld/studio-project-1/issues/22) | Add date range filtering for selection updates | Should | Existing selection dates, program and stream filters, and the filterItems() function. |
| [#23](https://github.com/rishabhssworld/studio-project-1/issues/23) | Allow users to save favourite streams on their device | Could | Existing program and stream selection, dynamic cards and JavaScript event handling. |

### 8.3 Screenshots

> Saved in `screenshots/final/` and embedded in my README. Tick each one. No secret may be visible in any of them.

- [x] `live-home-1280.png`
- [x] `live-core-1280.png`
- [x] `live-core-375.png`
- [x] `network-post-201.png` (the request, its payload and the 201 answer)
- [x] `render-log.png`
- [x] `db-select.png` (a SELECT of my table)
- [x] `home-validation.png` and `core-validation.png`

### 8.4 Pull Requests, issues and release

**Issue Server (closed):** https://github.com/rishabhssworld/studio-project-1/issues/12
**Issue Database (closed):** https://github.com/rishabhssworld/studio-project-1/issues/13
**Issue Connect (closed):** https://github.com/rishabhssworld/studio-project-1/issues/14
**Issue Deploy (closed, live URL in the comment):** https://github.com/rishabhssworld/studio-project-1/issues/15
**Issue Docs (closed):** https://github.com/rishabhssworld/studio-project-1/issues/16
**Merged Pull Request, Server:** https://github.com/rishabhssworld/studio-project-1/pull/18
**Merged Pull Request, Database:** https://github.com/rishabhssworld/studio-project-1/pull/19
**Merged Pull Request, Connect:** https://github.com/rishabhssworld/studio-project-1/pull/20
**Merged Pull Request, Deploy:** https://github.com/rishabhssworld/studio-project-1/pull/24
**Merged Pull Request, Docs:** https://github.com/rishabhssworld/studio-project-1/pull/25
**Release v1.0.0:** https://github.com/rishabhssworld/studio-project-1/releases/tag/v1.0.0

### 8.5 History and safety

```text
(git log v0.2.0..HEAD --oneline | wc -l)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git log v0.2.0..HEAD --oneline | wc -l
      31
```
```text
(git log v0.2.0..HEAD --format='%ad' --date=short | sort -u | wc -l)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git log v0.2.0..HEAD --format='%ad' --date=short | sort -u | wc -l
       3
```
```text
(git tag)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git tag
v0.1.0
v0.2.0
```
```text
(git branch -a)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git branch -a
  feature/add-items
  feature/deploy
* feature/documentation
  feature/find-items
  feature/html-pages
  feature/polish
  feature/responsive-css
  feature/show-items
  main
  remotes/origin/HEAD -> origin/main
  remotes/origin/feature/add-items
  remotes/origin/feature/connect-client
  remotes/origin/feature/database
  remotes/origin/feature/deploy
  remotes/origin/feature/find-items
  remotes/origin/feature/html-pages
  remotes/origin/feature/polish
  remotes/origin/feature/responsive-css
  remotes/origin/feature/server-api
  remotes/origin/feature/show-items
  remotes/origin/main
```
```text
(git ls-files | grep -E "^\.env$|node_modules"   must print nothing)
nothing
```
```text
(git log --all -p | grep -nE "postgres(ql)?://"   every line must be a fake example such as USER:PASSWORD)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git log --all -p | grep -nE "postgres(ql)?://"
260:+DATABASE_URL=postgres://USER:PASSWORD@localhost:5432/pr_pathway_hub
523:@@ -7,3 +7,5 @@ DATABASE_URL=postgres://USER:PASSWORD@HOST:5432/DATABASE_NAME
2063:-- **Connection string, with the password and host hidden (keep the shape):** `postgres://USER:***@HOST:PORT/NAME`
2064:+- **Connection string, with the password and host hidden (keep the shape):** `postgres://USER@HOST:5432/pr_pathway_hub` (local development connection without a password)
4754:+DATABASE_URL=postgres://USER:PASSWORD@HOST:5432/DATABASE_NAME
5174:+- **Connection string, with the password and host hidden (keep the shape):** `postgres://USER:***@HOST:PORT/NAME`
```
```text
(git log --oneline --graph --all | head -30)
(base) rishabhbhutani@RISHABHs-MacBook-Pro studio-project-1 % git log --oneline --graph --all | head -30
* 6ce3938 Complete final README and add testing screenshots
*   565758d Merge pull request #24 from rishabhssworld/feature/deploy
|\  
| * d913364 Document Render deployment and verify live application
|/  
* 41c53fa Complete quality checks and restore accessibility features
* 45e5880 Fix outdated persistence description and document debugging tests
* 7605585 Document API and frontend regression tests
*   808b011 Merge pull request #20 from rishabhssworld/feature/connect-client
|\  
| * a6ad845 Document full-stack integration and request flow
| * 5874307 Connect Remove button to DELETE API
| * c25f141 Connect add form to POST API with server error handling
| * d29be5f Load selection updates from the server API
| * 0044feb Document first successful Render deployment
|/  
*   d278394 Merge pull request #19 from rishabhssworld/feature/database
|\  
| * aa7e671 Verify database persistence and configurable port
| * 705a7b8 Connect Express API to PostgreSQL using parameterized queries
| * b4e87a7 Add seed.sql with the starting rows
| * 64f2948 Create PostgreSQL schema for selection updates
|/  
* 7b2a67c Document server pull request and merge evidence
*   da5015e Merge pull request #18 from rishabhssworld/feature/server-api
|\  
| * 7e2b57c Record server proof in the notebook
| * 9ea4b58 Serve the site from the public folder with express.static
| * 44a8631 Build and test GET POST and DELETE routes
| * d38c5a4 Add request logging, static and JSON middleware
```

```text
The Git history evidence above was collected before the final notebook commit, documentation merge and v1.0.0 release.
```
---

## Part 9: The Showcase (Outcome 12)

### 9.1 My showcase time

- **When I present in class (date and time):** Friday, December 18, 2026, in the afternoon.
- **What I will bring and set up before my turn:** 
  - VS Code with the project repository open.
  - Local PostgreSQL and Express server running.
  - The live Render website open in Chrome.
  - Chrome DevTools ready for API demonstrations.
  - Two terminal windows for server logs, curl requests and SQL queries.
  - GitHub repository, pull requests and final release.
  - Completed README, project notebook and testing screenshots.

### 9.2 My script

> What I will say and click in each section. Short notes, not sentences to read. The minutes add up to 20 to 30 in total.

| Section | Minutes | What I will say and show |
|---|---|---|
| 1. Opening | 1 | Introduce PR Pathway Hub, its intended users and the problem it addresses. |
| 2. Live demo | 5 | Open the Home page, show the latest updates, browse records, search OINP, filter by program and stream, add a temporary record, refresh, mark it as reviewed and remove it. |
| 3. One action through every layer | 4 | Submit a selection update. Show the POST request, JSON payload and 201 response in DevTools. Trace the request through Express, validation and the PostgreSQL INSERT query. Show the new record using SELECT. |
| 4. Code review | 7 | Explain index.js, validateItem.js, schema.sql, public/app.js and public/home.js. Discuss middleware, routes, parameterized queries, async/await, fetch and DOM updates. |
| 5. A bug found out loud | 2 | Temporarily change the local frontend fetch URL from /updates to /update. Observe the 404 response in DevTools and the server request log. Identify the incorrect endpoint, restore it and verify that the updates load. |
| 6. Deployment | 2 | Show the Render web service, hosted PostgreSQL database, deployment logs, environment variable names and live URL. Explain the cold-start delay. |
| 7. Future Work and limits | 2 | Explain browser-only review status, historical data, missing authentication and unfinished points calculators. Show future-work issues #21, #22 and #23 and explain plans for Web Development II. |
| 8. Questions | 3 to 5 | Answer questions about the frontend, server, database, validation, HTTP status codes and deployment. |

- **My one-sentence problem statement:** People exploring Canadian permanent residence pathways often need to search multiple websites to find relevant immigration selection updates, so PR Pathway Hub provides a central place to browse and search recorded updates.
- **The files I will open in the code review, in order, and the one point I will make about each:** 
  1. index.js - How Express receives HTTP requests, communicates with PostgreSQL and sends responses.
  2. validateItem.js - How server-side validation rejects invalid selection updates before they reach the database.
  3. schema.sql - How the database table, primary key, column types and constraints are defined.
  4. seed.sql - How the 10 initial selection updates are inserted into the database.
  5. public/app.js - How fetch, event listeners and DOM manipulation connect the frontend to the API.
  6. public/home.js - How the frontend retrieves, sorts and displays the three latest updates.
  7. .env.example - How environment variables allow database and port configuration without exposing real credentials.

- **The bug I will find out loud, and how I will isolate it:** I will temporarily change fetch("/updates") to fetch("/update") in public/app.js while running the application locally. The browser will display an error message, the Network panel will show HTTP 404, and the server terminal will show GET /update. I will compare the frontend URL with the Express GET route, restore the correct endpoint and refresh the page to confirm the fix.

### 9.3 Ready checks

- [x] The live site is awake (I opened it 5 minutes before)
- [x] My tabs are ready: live page, Network panel, VS Code files, Render dashboard, SQL tool
- [x] No secret value will appear on screen (I checked my `.env`, the Render environment panel and my terminal history)
- [x] My database holds clean demo data
- [x] I have a plan if the live site is down (run it locally and say so calmly)
- [x] I have my laptop, my charger and a way to connect to the classroom screen

### 9.4 Rehearsal

- **Total time of my full run-through:** Planned duration is 26–28 minutes
- **What I cut or changed after the rehearsal:** To be completed after my timed rehearsal

### 9.5 Where the Outcomes show

> One line each. This is also the table in your README. Add a line at the end of each Part (the guide reminds you), and finish Outcomes 1 to 6 here.

| Outcome | One line I will say about where it shows in my project |
|---|---|
| 1 | I used Git and GitHub for version control, curl for HTTP requests and Chrome DevTools to inspect browser requests and responses. |
| 2 | I planned the project using MoSCoW priorities, success criteria, wireframes and a storyboard. |
| 3 | I created semantic HTML pages with accessible forms, labels, navigation and status messages. |
| 4 | I used CSS, Flexbox, Grid and responsive layouts to support desktop and mobile devices. |
| 5 | I used JavaScript, DOM manipulation and event listeners to create cards, search records and filter selection updates. |
| 6 | I used async/await, fetch, JSON and try/catch to retrieve data and handle errors. |
| 7 | I used Node.js, npm, modules and environment variables to build and configure the backend application. |
| 8 | I built an Express server with GET, POST and DELETE routes, middleware and HTTP status codes, and tested it using curl. |
| 9 | I used PostgreSQL to store selection updates permanently and parameterized SQL queries to retrieve, insert and delete records. |
| 10 | I connected the frontend to the Express API using fetch, handled server errors and verified database persistence through the website. |
| 11 | I deployed the Express application and PostgreSQL database on Render and verified live API responses, deployment logs and cold-start response time. |
| 12 | I documented the project using a README, project notebook, GitHub issues, pull requests, screenshots and a final showcase plan. |

---

## Part 10: Reflection

> Two to four sentences each, about your own project.

1. **Runtime:** Before this project, I mainly used JavaScript in the browser. I learned that Node.js allows JavaScript to run outside the browser and provides access to modules, files, environment variables and databases. I also learned that browser objects such as document and window are not available in Node.js.
2. **Server and browser:** I learned that the browser handles user interaction, while the Express server processes HTTP requests and communicates with the database. I implemented GET, POST and DELETE routes and used appropriate HTTP status codes. I also learned why validation is necessary on the server even when the browser already validates the form.
3. **Database:** Initially, my server stored selection updates in an array, which lost its changes after restarting. I replaced the array with PostgreSQL so that records could persist. I also learned how primary keys, database constraints and parameterized queries work.
4. **Integration:** I connected my existing Milestone 2 frontend to the Express API using fetch and async/await. I learned how data moves between the browser, server and database. Using Chrome DevTools, curl and server logs helped me identify the layer responsible for an error.
5. **Deployment:** I deployed my Express application and PostgreSQL database on Render. I learned how environment variables allow the same application to work locally and in production. I also observed the difference between a warm request and a cold-start request on the free hosting plan.
6. **Plan against result:** My original plan included selection updates, detailed stream requirements and points calculators. I successfully implemented the selection updates feature as a full-stack application with persistent storage, but the detailed requirements and calculators were not completed. I decided to continue developing those features in Web Development II instead of rushing their implementation.
7. **What next:** I plan to continue PR Pathway Hub next semester during Web Development II. I want to implement points calculators, detailed stream requirements, administrator authentication, date filtering and favourite streams. My existing frontend, REST API and PostgreSQL database provide a foundation for these improvements.
8. **Tools (including any AI tool, and what I did myself):** I used VS Code, Git, GitHub, Chrome DevTools, curl, PostgreSQL, npm and Render throughout this project. I used ChatGPT for code examples, debugging, explanations and documentation drafts. I personally worked in my local repository, configured the databases and deployment, executed commands, tested the application, captured evidence, managed GitHub issues and pull requests, and reviewed the implementation to prepare for my showcase.

### Self-assessment

| Area | Points | My score | One line of justification |
|---|---|---|---|
| Plan, API spec and data model | 8 | 7 | Completed the API specification and data model, although some original project features remain incomplete. |
| Node project and Express server | 15 | 14 | Implemented middleware, validation, REST API routes and HTTP responses. |
| Database and persistence | 12 | 12 | Integrated PostgreSQL and verified persistence, database constraints and parameterized queries. |
| Connecting the front end | 10 | 10 | Connected the frontend to the GET, POST and DELETE endpoints successfully. |
| Testing and debugging | 10 | 9 | Completed API and frontend tests and documented debugging experiments. |
| Deployment | 10 | 10 | Successfully deployed the application and database and verified live functionality. |
| Git, GitHub and README | 10 | 9 | Maintained feature branches, commits, issues, pull requests, documentation and screenshots. |
| Reflection and completeness | 5 | 4 | Completed the reflection and documented the project's limitations and future work. |
| Showcase | 20 | Pending | To be assessed after the presentation. |

## Bonus (optional)

- **Level up (+3 for the first, +2 for a second):** which one, the code, and a proof: Not attempted
