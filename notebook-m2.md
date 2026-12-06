# Studio Project 1, Milestone 2: Project Notebook

> **How to use this notebook.** Replace every line that says `YOUR ANSWER HERE` (and delete the grey instruction lines that start with `>`) with your own work. Keep the headings. Commit after each part. Do not leave any instruction text in your final version. Save this file in the root of your repository as `notebook-m2.md`.

**Student name:** Rishabh Bhutani
**GitHub username:** rishabhssworld
**Project name:** PR Pathway hub

> This notebook is my own individual work. I wrote my own plan, data, code, tests and reflections.

---

## Part 0: Set Up and Adapt Your Issues

**Repository link:** https://github.com/rishabhssworld/studio-project-1

```text
(base) rishabhbhutani@MacBookPro studio-project-1 % git log --oneline | wc -l
      18
(base) rishabhbhutani@MacBookPro studio-project-1 % git tag
v0.1.0
```

### 0.3 Live Server

- **The address bar of my page when opened with Live Server:** http://127.0.0.1:5500/site/updates.html

### 0.4 My three features

> Each of your Issues #3, #4 and #5 becomes one browser-only feature: **Show** (load and display a list from `data.json`), **Find** (live search), **Add** (validated form, then mark and tally). Edit each issue on GitHub with a new, specific title. The "Done when" checklist comes at the end of Part 1.

| Issue | Feature title (as edited on GitHub) | Kind (Show, Find or Add) | Success criterion from Milestone 1 it serves |
|---|---|---|---|
| Issue | Feature title (as edited on GitHub) | Kind (Show, Find or Add) | Success criterion from Milestone 1 it serves |
|---|---|---|---|
| #3 | Feature: Load and display immigration selection updates from JSON | Show | Criterion 2: Find the latest recorded selection update within three clicks from the Home page. |
| #4 | Feature: Live search for immigration selection updates | Find | Criterion 2: Help users quickly find the latest recorded selection update for a chosen stream. |
| #5 | Feature: Add and mark immigration selection updates | Add | Indirectly supports criterion 2 by allowing new selection updates to be added and marked as reviewed. |

**Did any of my Milestone 1 Must-haves need a server (log in, save forever, send email)? What did I do with it?** No. My Milestone 1 Must-have features can work in the browser using JavaScript and a JSON file. In Milestone 2, newly added updates and their review status will remain available until the page is reloaded. Permanent data storage will be implemented in a future milestone.

---

## Part 1: Plan the Behaviour

### 1.1 Show spec

| Question | My answer |
|---|---|
| Which pages show data, and which part of the page | Home: latest updates section. Browse Updates: results section. |
| Fields of each card, in wireframe order | Program, stream, selection date, invitations issued, cutoff score and official-source link. |
| Loading message (exact text) | Loading selection updates... |
| Message if the file cannot be loaded (exact text) | Unable to load selection updates. Please try again later |
| Empty-list message (exact text) | No selection updates available|
| How many cards the home page shows |	3 latest selection updates |

### 1.2 Find spec

| Question | My answer |
|---|---|
| Fields the search looks at (at least two) | Program name and stream name |
| What must NOT matter (capitals, extra spaces) | Capital letters, lowercase letters and extra spaces |
| Count line, in my own words (pattern with numbers) | Showing 3 of 10 selection updates |
| No-match message (exact text) | No selection updates match your search |
| When the filter runs (events, and once after the data arrives) | Whenever the user types in the search box and once after the JSON data finishes loading |

### 1.3 Add spec

> List the fields in the same order as the form. Validate in this order and stop at the first problem. Write the exact message now, and use it exactly in the code.

| # | Field | Control type | Rule | Exact message |
|---|---|---|---|---|
| 1 | Program | Dropdown | A program must be selected | Please select a program |
| 2 | Stream | Text | Cannot be empty or only spaces | Please enter a stream name |
| 3 | Selection date | Date | A valid date must be entered | Please enter a valid selection date |
| 4 | Invitations issued | Number | Whole number greater than zero | Please enter a valid number of invitations |
| 5 | Cutoff score | Number | Optional; non-negative whole number if provided | Please enter a valid cutoff score |
| 6 | Official-source URL | URL | Optional; must be a valid HTTPS URL if provided. | Please enter a valid HTTPS URL. |

- **What a good add does (list every change on the page):** Adds a new selection update to the list, updates the result count and tally, applies the current search and filters, clears the form and error message, and returns focus to the first field. The new update is initially marked as not reviewed.
- **The mark state (what the true/false field means, and the words for each state):** True means "Reviewed" and false means "Not reviewed". Users can switch between both states.
- **Tally line (pattern):** Reviewed: X of Y selection updates.

### 1.4 Test plan

> At least five tests per feature, written BEFORE the code. Keep the same numbering when you run them in Part 6.

| ID | Feature | Do this | You should see |
|---|---|---|---|
| S1 | Show | Open the Browse Updates page | All selection updates from data.json appear |
| S2 | Show | Open the Home page | The three latest selection updates appear |
| S3 | Show | Load the page using a slow internet simulation | Loading selection updates... |
| S4 | Show | Temporarily rename data.json | Unable to load selection updates. Please try again later. |
| S5 | Show | Temporarily replace the JSON contents with an empty array | No selection updates available |
| F1 | Find | Search for OINP | Only matching OINP updates appear |
| F2 | Find | Search for oinp with extra spaces | The same results as F1 appear |
| F3 | Find | Search for Foreign Worker | Only updates matching that stream appear |
| F4 | Find | Search for xyz123 | No selection updates match your search. The result count shows zero matches |
| F5 | Find | Clear the search, select RCIP from the dropdown and search for Sudbury | Only matching Sudbury RCIP updates appear, with the correct result count |
| A1 | Add | Submit without selecting a program | Please select a program |
| A2 | Add | Enter an empty stream name or only spaces | Please enter a stream name |
| A3 | Add | Leave the selection date empty | Please enter a valid selection date |
| A4 | Add | Enter negative or decimal values for invitations issued | Please enter a valid number of invitations|
| A5 | Add | Enter valid information and submit the form | A new card appears, the count increases and the form clears |
| A6 | Add | Enter a negative or decimal cutoff score | Please enter a valid cutoff score |
| A7 | Add | Mark an update as reviewed and then unmark it | The review status and tally change correctly |
| A8 | Add | Refresh the page after adding an update | The newly added update disappears |
| A9 | Add | Enter an invalid official-source URL with all other fields valid. | Please enter a valid HTTPS URL. No new card is added. |


### 1.5 "Done when" checklists

> Three checks for each issue, copied from your test plan. Paste what you wrote on GitHub.

| Issue | "Done when" (three checks, with test ids) |
|---|---|
| #3 | 1. All selection updates are loaded from data.json and displayed (S1). 2. The three latest updates appear on the Home page (S2). 3. Loading, error and empty-list messages work correctly (S3, S4, S5). |
| #4 | 1. Live search filters updates by program and stream (F1, F3). 2. Search ignores capitalization and extra spaces (F2). 3. Result counts, no-match messages and combined dropdown filtering work correctly (F4, F5). |
| #5 | 1. Invalid inputs are rejected with correct error messages (A1, A2, A3, A4, A6). 2. Valid submissions create an update, increase the count and clear the form (A5). 3. Review status and tally work correctly, and new updates disappear after reloading (A7, A8). |

---

## Part 2: The Data File

### 2.2 My data.json

> Paste the whole file. 8 to 12 items. Note which item has the tricky text and which has the long text.

```json
[
  {
    "id": 1,
    "program": "OINP",
    "stream": "Foreign Worker Stream - Eastern Ontario",
    "date": "2025-12-11",
    "invitations": 89,
    "cutoffScore": 54,
    "source": "https://www.ontario.ca/page/invitations-apply-oinp",
    "reviewed": false
  },
  {
    "id": 2,
    "program": "OINP",
    "stream": "Foreign Worker Stream - Northern Ontario",
    "date": "2025-12-11",
    "invitations": 29,
    "cutoffScore": 51,
    "source": "https://www.ontario.ca/page/invitations-apply-oinp",
    "reviewed": false
  },
  {
    "id": 3,
    "program": "OINP",
    "stream": "International Student Stream - Eastern Ontario",
    "date": "2025-12-11",
    "invitations": 93,
    "cutoffScore": 77,
    "source": "https://www.ontario.ca/page/invitations-apply-oinp",
    "reviewed": false
  },
  {
    "id": 4,
    "program": "OINP",
    "stream": "Foreign Worker Stream - Regional Economic Development through Immigration (REDI)",
    "date": "2025-12-10",
    "invitations": 29,
    "cutoffScore": 45,
    "source": "https://www.ontario.ca/page/invitations-apply-oinp",
    "reviewed": false
  },
  {
    "id": 5,
    "program": "OINP",
    "stream": "Foreign Worker Stream - Healthcare & Early Childhood Education",
    "date": "2025-12-10",
    "invitations": 398,
    "cutoffScore": 49,
    "source": "https://www.ontario.ca/page/invitations-apply-oinp",
    "reviewed": false
  },
  {
    "id": 6,
    "program": "Express Entry",
    "stream": "French Language Proficiency",
    "date": "2025-10-06",
    "invitations": 4500,
    "cutoffScore": 432,
    "source": "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=371",
    "reviewed": false
  },
  {
    "id": 7,
    "program": "Express Entry",
    "stream": "French Language Proficiency",
    "date": "2025-03-21",
    "invitations": 7500,
    "cutoffScore": 379,
    "source": "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=341",
    "reviewed": false
  },
  {
    "id": 8,
    "program": "Express Entry",
    "stream": "Healthcare and Social Services Occupations",
    "date": "2025-05-02",
    "invitations": 500,
    "cutoffScore": 510,
    "source": "https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=345",
    "reviewed": false
  },
  {
    "id": 9,
    "program": "RCIP",
    "stream": "Sudbury - Intake 1",
    "date": "2025-06-27",
    "invitations": 66,
    "cutoffScore": 84,
    "source": "https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/",
    "reviewed": false
  },
  {
    "id": 10,
    "program": "RCIP",
    "stream": "Sudbury - Intake 2",
    "date": "2025-07-18",
    "invitations": 77,
    "cutoffScore": 83,
    "source": "https://investsudbury.ca/why-sudbury/newcomers/rcip-and-fcip-candidates/",
    "reviewed": false
  }
]
```

**Fields, and what each one holds (one line each):** 
- `id`: Unique identifier for each selection update.
- `program`: Name of the immigration program.
- `stream`: Name of the immigration stream or selection category.
- `date`: Selection date or intake closing date.
- `invitations`: Number of invitations issued or community recommendations.
- `cutoffScore`: Minimum score, if published.
- `source`: Link to the official source.
- `reviewed`: Boolean indicating whether the update has been reviewed.

**Which M1 data detail each field comes from:** The program, stream, date, invitations, cutoffScore and source fields come from my Milestone 1 data sketch in Part 2.3. The id and reviewed fields are new additions for Milestone 2 to uniquely identify records and track their review status.

**Tricky-text item (id) and long-text item (id):** 
- Tricky-text item: ID 5, containing the special character &.
- Long-text item: ID 4, containing the full Regional Economic Development through Immigration (REDI) name.

**Which of my Milestone 1 form controls are NOT fields of an item, and why:** The program and stream filter controls are used to find existing selection updates. Their selected values are not stored separately because they control which records are displayed rather than creating new records.

### 2.3 Console proof

```text
JSON.parse('[{"id": 1,}]')
VM499:1 Uncaught SyntaxError: Expected double-quoted property name in JSON at position 10 (line 1 column 11) (at VM499:1:11)
    at JSON.parse (<anonymous>)
    at <anonymous>:1:6
```
```text
JSON.parse('[{"id": 1}]')
[{id: 1}]
length: 1
```

**What is wrong with `[{"id": 1,}]`, and why would the same mistake in `data.json` break the page?** There is an extra comma after the last property, which is not allowed in JSON. If data.json contains the same mistake, JavaScript will fail to parse the file, and the selection updates will not be displayed on the page.

### 2.4 Network panel proof

- **Request method:** GET
- **Status code:** 200 OK
- **Content-Type:** application/json; charset=UTF-8
- **Size and time:** 3.5 kB transferred (3,150 bytes of content), 176.08 ms.

---

## Part 3: Show It (fetch and render)

### 3.1 My code

```js
/* ==========================================================
   Core page script (Studio Project 1, Milestone 2)
   Fill in the sections in order. Commit after each one.
   Plain JavaScript only. const first. === always.
   Text from the file or from a visitor goes in with textContent.
   ========================================================== */

/* 1. ELEMENTS (all your const lines together; the ids must match your HTML) */
const itemList = document.querySelector("#item-list");
const listStatus = document.querySelector("#list-status");


/* 2. STATE (the data lives here; the page is only a picture of it) */
let items = [];


/* 3. BUILD ONE CARD (createElement, textContent, appendChild) */
function buildCard(item) {
  const li = document.createElement("li");

  const card = document.createElement("article");
  card.classList.add("card");

  const heading = document.createElement("h3");
  heading.textContent = item.program;

  const stream = document.createElement("p");
  stream.textContent = item.stream;

  const date = document.createElement("p");
  date.textContent = "Date: " + item.date;

  const invitations = document.createElement("p");

  if (item.program === "RCIP") {
    date.textContent = "Intake closing date: " + item.date;
    invitations.textContent = "Candidates recommended: " + item.invitations;
  } else {
    invitations.textContent = "Invitations issued: " + item.invitations;
  }

  const score = document.createElement("p");
  score.textContent = "Cutoff score: " + (item.cutoffScore ?? "Not published");

  const source = document.createElement("a");
  source.href = item.source;
  source.textContent = "Official source";

  card.appendChild(heading);
  card.appendChild(stream);
  card.appendChild(date);
  card.appendChild(invitations);
  card.appendChild(score);
  card.appendChild(source);

  li.appendChild(card);

  return li;
}


/* 4. SHOW THE LIST (empty the list, then add one card per item) */
function renderItems(list) {
  itemList.textContent = "";

  for (const item of list) {
    itemList.appendChild(buildCard(item));
  }
}


/* 5. LOAD THE DATA (async function, fetch, response.ok, try/catch) */
async function loadItems() {
  listStatus.textContent = "Loading selection updates...";

  try {
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }

    items = await response.json();

    items.sort((a, b) => b.date.localeCompare(a.date));

    renderItems(items);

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


/* 6. FIND (filterItems: trim, lowercase, includes, count, no-match message) */


/* 7. ADD (submit event, preventDefault, validate in order, push to items) */


/* 8. MARK AND TALLY (toggle the true/false field, rewrite the tally line) */


/* 9. START (call your load function once, at the bottom) */
loadItems();

```

### 3.2 Home page code

```js
YOUR ANSWER HERE
```

### 3.3 Live Server or file://

- **The Console message when I opened the core page by double-clicking it (file://):** 
Access to fetch at 'file:///.../site/data.json' from origin 'null' has been blocked by CORS policy.

Failed to load resource: net::ERR_FAILED

TypeError: Failed to fetch
    at loadItems (app.js:77:28)
    at app.js:112:1

### 3.4 Console proof

```text
(document.querySelectorAll("#item-list article").length)
document.querySelectorAll("#item-list article").length
10

```
```text
Failed to load resource: the server responded with a status of 404 (Not Found)

Error: HTTP error: 404
    at loadItems (app.js:76:13)
```
```text
SyntaxError: Expected double-quoted property name in JSON at position 3147 (line 101 column 3) (at VM852:101:3)
```
```text
(the message I see when data.json is []  )
```

### 3.5 Breakpoint

- **Where I put the breakpoint (file and line):** app.js, line 81, before sorting the items array.
- **One sentence on what I saw in the Scope panel and what it told me:** I saw that the response status was 200 and the items array contained 10 objects, confirming that the JSON data was successfully loaded and parsed before rendering.

### 3.6 Explain

- **Why does `fetch()` not reject on a 404, and what do I check instead?** Fetch does not reject on a 404 because the server still returns an HTTP response. I check response.ok to determine whether the request was successful. If it is false, I throw an error that is handled by the catch block.
- **Why are there two `await` lines (fetch and `.json()`)?** The first await waits for the server to return a response. The second await waits for the response body to be read and converted from JSON into a JavaScript array.
- **What did I see on Slow 3G, and why did the page not freeze?** When I tested the page using 3G network throttling, the "Loading selection updates..." message appeared before the cards were displayed. The page did not freeze because fetch uses asynchronous operations, allowing the browser to remain responsive while waiting for the data.

```text
(git log v0.1.0..HEAD --oneline | wc -l   after the merge of feature/show-items: expect about 12)
(base) rishabhbhutani@MacBookPro studio-project-1 % git log v0.1.0..HEAD --oneline | wc -l
      10
```

---

## Part 4: Find It (live filter)

### 4.1 My code

```js
const itemSearch = document.querySelector("#item-search");
const programSelect = document.querySelector("#program");
const streamSelect = document.querySelector("#stream");
const filterForm = document.querySelector("#filter-form");
const resultCount = document.querySelector("#result-count");
const noResults = document.querySelector("#no-results");

async function loadItems() {
  listStatus.textContent = "Loading selection updates...";

  try {
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }

    items = await response.json();

    items.sort((a, b) => b.date.localeCompare(a.date));

    populateStreams();
    filterItems();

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

function populateStreams() {
  streamSelect.textContent = "";

  const allOption = document.createElement("option");
  allOption.value = "";
  allOption.textContent = "All streams and categories";
  streamSelect.appendChild(allOption);

  const selectedProgram = programSelect.value;

  const streamItems = items.filter(
    (item) => selectedProgram === "" || item.program === selectedProgram,
  );

  const streams = [...new Set(streamItems.map((item) => item.stream))];

  for (const stream of streams) {
    const option = document.createElement("option");
    option.value = stream;
    option.textContent = stream;
    streamSelect.appendChild(option);
  }
}

function filterItems() {
  const search = itemSearch.value.trim().toLowerCase();
  const selectedProgram = programSelect.value;
  const selectedStream = streamSelect.value;

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.program.toLowerCase().includes(search) ||
      item.stream.toLowerCase().includes(search);

    const matchesProgram =
      selectedProgram === "" || item.program === selectedProgram;

    const matchesStream =
      selectedStream === "" || item.stream === selectedStream;

    return matchesSearch && matchesProgram && matchesStream;
  });

  renderItems(filteredItems);

  resultCount.textContent =
    "Showing " +
    filteredItems.length +
    " of " +
    items.length +
    " selection updates.";

  noResults.classList.toggle(
    "hidden",
    filteredItems.length > 0 || items.length === 0,
  );
}

itemSearch.addEventListener("input", filterItems);

programSelect.addEventListener("change", () => {
  populateStreams();
  filterItems();
});

streamSelect.addEventListener("change", filterItems);

filterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterItems();
});
```

### 4.2 Console proof

```text
document.querySelector("#no-results").classList.contains("hidden")

On page load:
true

After searching OINP:
true

After searching xyz123:
false
```
```text
(document.querySelector("#no-results").classList.contains("hidden")   for the same three moments)
```

### 4.3 Explain

- **Why does an empty search box show every item?** An empty search string matches every program and stream because includes("") returns true. Therefore, all items are displayed when no dropdown filters are selected.
- **Why do I filter the `items` array and not the cards on the page?** The items array contains the original data. Filtering the array allows me to display matching records without losing the original data when the search changes.
- **Why is `filterItems` called again inside `loadItems`?** The data loads asynchronously. Calling filterItems after the JSON data arrives ensures that the correct cards and result count are displayed using the loaded data.

```text
(git log v0.1.0..HEAD --oneline | wc -l   after the merge of feature/find-items: expect about 18)
(base) rishabhbhutani@MacBookPro studio-project-1 % git log v0.1.0..HEAD --oneline | wc -l

      14
```

### 4.4 Pace check

```text
(git log v0.1.0..HEAD --format='%ad' --date=short | sort -u | wc -l   halfway: you need at least two days now)
(base) rishabhbhutani@MacBookPro studio-project-1 % git log v0.1.0..HEAD --format='%ad' --date=short | sort -u | wc -l
       3
```

---

## Part 5: Add It (validated form, mark and tally)

### 5.1 My code

```js
const addForm = document.querySelector("#add-form");
const addProgram = document.querySelector("#add-program");
const addStream = document.querySelector("#add-stream");
const addDate = document.querySelector("#add-date");
const addInvitations = document.querySelector("#add-invitations");
const addScore = document.querySelector("#add-score");
const addSource = document.querySelector("#add-source");
const formMessage = document.querySelector("#form-message");
const tally = document.querySelector("#tally");

function buildCard(item) {
  const li = document.createElement("li");

  const card = document.createElement("article");
  card.classList.add("card");

  const heading = document.createElement("h3");
  heading.textContent = item.program;

  const stream = document.createElement("p");
  stream.textContent = item.stream;

  const date = document.createElement("p");
  date.textContent = "Date: " + item.date;

  const invitations = document.createElement("p");

  if (item.program === "RCIP") {
    date.textContent = "Intake closing date: " + item.date;
    invitations.textContent = "Candidates recommended: " + item.invitations;
  } else {
    invitations.textContent = "Invitations issued: " + item.invitations;
  }

  const score = document.createElement("p");
  score.textContent = "Cutoff score: " + (item.cutoffScore ?? "Not published");

  const source = document.createElement("p");

  if (item.source && item.source.startsWith("https://")) {
    const link = document.createElement("a");
    link.href = item.source;
    link.textContent = "Source link";
    source.appendChild(link);
  } else {
    source.textContent = "No source provided.";
  }

  card.appendChild(heading);
  card.appendChild(stream);
  card.appendChild(date);
  card.appendChild(invitations);
  card.appendChild(score);
  card.appendChild(source);

  const reviewStatus = document.createElement("p");
  reviewStatus.textContent = item.reviewed ? "Reviewed" : "Not reviewed";

  const reviewButton = document.createElement("button");
  reviewButton.type = "button";
  reviewButton.classList.add("btn");

  reviewButton.textContent = item.reviewed
    ? "Mark as not reviewed"
    : "Mark as reviewed";

  card.classList.toggle("done", item.reviewed);

  reviewButton.addEventListener("click", () => {
    item.reviewed = !item.reviewed;
    filterItems();
  });

  card.appendChild(reviewStatus);
  card.appendChild(reviewButton);

  li.appendChild(card);

  return li;
}

function filterItems() {
  const search = itemSearch.value.trim().toLowerCase();
  const selectedProgram = programSelect.value;
  const selectedStream = streamSelect.value;

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.program.toLowerCase().includes(search) ||
      item.stream.toLowerCase().includes(search);

    const matchesProgram =
      selectedProgram === "" || item.program === selectedProgram;

    const matchesStream =
      selectedStream === "" || item.stream === selectedStream;

    return matchesSearch && matchesProgram && matchesStream;
  });

  renderItems(filteredItems);

  resultCount.textContent =
    "Showing " + filteredItems.length + " of " +
    items.length + " selection updates.";

  noResults.classList.toggle(
    "hidden",
    filteredItems.length > 0 || items.length === 0
  );

  updateTally();
}
  
  addForm.addEventListener("submit", (event) => {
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
    id: Math.max(0, ...items.map((item) => item.id)) + 1,
    program: program,
    stream: stream,
    date: date,
    invitations: invitations,
    cutoffScore: cutoffScore,
    source: source,
    reviewed: false,
  };

  items.push(newItem);
  items.sort((a, b) => b.date.localeCompare(a.date));

  const previousStream = streamSelect.value;

  populateStreams();
  streamSelect.value = previousStream;
  filterItems();

  addForm.reset();
  formMessage.textContent = "";
  addProgram.focus();
});

function updateTally() {
  const reviewedCount = items.filter((item) => item.reviewed).length;

  tally.textContent =
    "Reviewed: " +
    reviewedCount +
    " of " +
    items.length +
    " selection updates.";
}
```

### 5.2 Console proof

```text
(document.querySelector("#form-message").textContent   after each refused input in tests A1 to A4)
document.querySelector("#form-message").textContent

A1 — No program selected:
'Please select a program.'

A2 — Empty stream name:
'Please enter a stream name.'

A3 — Empty date:
'Please enter a valid selection date.'

A4 — Invalid invitations:
'Please enter a valid number of invitations.'

A6 — Invalid cutoff score:
'Please enter a valid cutoff score.'

A9 — Invalid source URL:
'Please enter a valid HTTPS URL.'
```
```text
document.querySelector("#item-list").textContent.trim()

After adding a valid record:
'RCIPSudbury - Test UpdateIntake closing date: 2026-12-05Candidates recommended: 75Cutoff score: 85No source provided.Not reviewedMark as reviewed...'

After adding <b>Ana</b>:
'...RCIP<b>Ana</b>Intake closing date: 2026-12-05Candidates recommended: 75Cutoff score: 85No source provided.Not reviewedMark as reviewed...'
```
```text
document.querySelector("#tally").textContent

On page load:
'Reviewed: 0 of 10 selection updates.'

After marking one card:
'Reviewed: 1 of 10 selection updates.'

After unmarking the card:
'Reviewed: 0 of 10 selection updates.'

After refreshing the page:
items.length
10
```

### 5.3 Explain

- **Why do I listen for `submit` on the form and not `click` on the button?** The submit event handles both clicking the submit button and pressing Enter. Using preventDefault() stops the page from reloading and allows JavaScript to validate the form first.
- **Why does `Number("")` need a check before `Number.isInteger()`?** Number("") returns 0, which is an integer. Checking for an empty input first prevents JavaScript from treating missing information as a valid number.
- **Why must the mark state live in the `items` array and not only in a CSS class?** The items array stores the actual review status of each record. If the status is stored only in a CSS class, it will be lost when the cards are recreated during filtering.

```text
(base) rishabhbhutani@MacBookPro studio-project-1 % git log v0.1.0..HEAD --oneline | wc -l
      18
```

---

## Part 6: Test, Break and Debug

### 6.1 Test results

> Run every test from your plan (1.4). Mark Pass or Fail. A failure that you found and fixed is a good sign.

| ID | Pass or fail | If fail: what was wrong, and the commit that fixed it |
|---|---|---|
| S1 | Pass | All 10 selection updates were displayed. |
| S2 | Pass | The three latest recorded updates appeared on the Home page. |
| S3 | Pass | The loading message appeared before the cards under 3G throttling. |
| S4 | Pass | The incorrect JSON file path produced a 404 error that was handled by the application. |
| S5 | Pass | The empty JSON array displayed the correct empty-list message. |
| F1 | Pass | Searching OINP returned 5 of 10 records. |
| F2 | Pass | Searching lowercase oinp with extra spaces returned the same 5 records as uppercase OINP. |
| F3 | Pass | Searching Foreign Worker returned 4 of 10 records. |
| F4 | Pass | Searching xyz123 returned zero records and displayed the no-match message. |
| F5 | Pass | Selecting RCIP and searching Sudbury returned 2 records. Selecting Intake 1 reduced the results to 1. |
| A1 | Pass | Missing program was rejected. |
| A2 | Pass | Empty stream name was rejected. |
| A3 | Pass | Missing selection date was rejected. |
| A4 | Pass | Invalid invitation count was rejected. |
| A5 | Pass | A valid record was successfully added to the list. |
| A6 | Pass | Invalid cutoff score was rejected. |
| A7 | Pass after fix | The tally was initially empty because updateTally() was placed after a return statement. Fixed in the commit "Implement validated update form and review tally". |
| A8 | Pass | Refreshing the page removed temporary records and restored the original 10 records. |
| A9 | Pass | Invalid source URL was rejected with the correct error message. |

### 6.2 Break it on purpose

| Break | What I predicted | Exact Console message (or what I saw) | Cause | Fix |
|---|---|---|---|---|
| (a) Wrong id in a `querySelector` | JavaScript will fail to find the search element. | Uncaught TypeError: Cannot read properties of null (reading 'addEventListener') at app.js:209:12 | The incorrect ID caused querySelector() to return null. | Restored the correct ID from #item-serch to #item-search. |
| (b) No `await` before `response.json()` | Sorting will fail because items contains a Promise instead of an array. | TypeError: items.sort is not a function at loadItems (app.js:124:11) | Without await, the JSON data has not been converted into an array. | Restored await before response.json(). |
| (c) No `event.preventDefault()` in the submit handler | The page will reload and the validation message will disappear. | Navigated to http://127.0.0.1:5500/site/updates.html?program=&stream=&date=&invitations=&score=&source= | The browser performed its default form submission. | Restored event.preventDefault() in the submit handler. |
| (d) No `return` after a refusal message | An invalid record with an empty stream name will be added. | items.length returned 11 instead of 10. | Without return, JavaScript continued executing after displaying the validation error. | Restored the return statement. Test A2 catches this bug. |

### 6.3 Two requests compared

### 6.3 Two requests compared

- **The data.json row, status and size, when the file is there:** data.json returned status 200 OK, with a transferred size of 3.5 kB and a request time of 26 ms.
- **The same row when the file is renamed:** data.json returned status 404 Not Found, with a transferred size of 0.4 kB and a request time of 5 ms.
- **What changed in the response, and why my code had to check response.ok:** The successful request returned the JSON data, while the unsuccessful request returned a smaller error response. Checking response.ok allowed my code to detect the 404 error and display an appropriate error message instead of trying to parse the error response as JSON.

### 6.4 Bug log

> At least one real bug that you did not plan, found while testing. Write "none" only if you truly found none, and say how you looked.

| # | What I saw | Where I found it (file and line) | Cause | Fix |
|---|---|---|---|---|
| 1 | Selection update cards did not appear. Console showed a 404 and MIME type error | updates.html, script tag in the head| Incorrect JavaScript filename| Changed scripts.js to app.js|
| 2 | No selection update cards appeared automatically, but calling loadItems() manually in the Console displayed all 10 cards. | app.js, Section 9 | Missing loadItems() function call. | Added loadItems(); at the bottom of app.js. |
| 3 | Home page cards did not appear. Console showed "Unexpected end of input". | home.js, line 76 | The buildCard() function was incomplete and missing its closing bracket. | Added the missing card-building statements, return statement and closing bracket. |
| 4 | Review tally remained empty. | app.js, filterItems() | updateTally() was placed after the return statement inside the filter callback, making it unreachable. | Moved updateTally() to the end of filterItems(). |

### 6.5 My Milestone 1 success criteria, re-checked

| Success criterion (copy from Milestone 1) | Met? | Evidence (a number, a time, a Console line) |
|---|---|---|
| At least four out of five test users can find a selected stream’s requirements and official-source link within one minute. | Not yet | Stream requirements are planned for a future milestone. Source links are available for selection updates. |
| At least four out of five test users can find the latest recorded selection update for a chosen stream within three clicks from the Home page. | Partially met | Home page pathway links, program filters and live search work. All 10 records load successfully, but formal testing with five users has not been completed. |
| For the first supported points calculator, all five prepared test cases produce the expected total and category breakdown calculated from the official scoring criteria. | Not yet | The points calculator is planned for a future milestone and has not been implemented. |

### 6.6 Screen sizes

### 6.6 Screen sizes

- **375px (no sideways page scroll, text and buttons readable):** Pass. The navigation and content fit the mobile screen, and the layout stacks vertically without horizontal scrolling.

- **800px:** Pass. The filter panel appears beside the selection updates, and the results are displayed in a single column.

- **1280px:** Pass. The filter panel appears on the left, and the selection updates are displayed in a two-column grid.

Horizontal overflow was checked using the following Console command:

document.documentElement.scrollWidth <= window.innerWidth

375px: true
800px: true
1280px: true

---

## Part 7: Polish

### 7.1 Checks

- [✓] `#list-status`, `#latest-status`, `#result-count`, `#no-results` and `#tally` have `aria-live="polite"`, and `#form-message` has `role="alert"`
- [✓] Both pages have a `<noscript>` message, and I saw it with JavaScript turned off
- [✓] `.hidden`, `.message` and `.done` work, and use colours from `:root`
- [✓] No red messages in the Console during normal use
- [✓] No `localStorage`, no cookies, and no data from any address except my own `data.json`
- [✓] No sideways page scroll at 375px

### 7.2 Contrast re-check

| Text colour | On | What it is | Ratio | Passes? |
|---|---|---|---|---|
| #b91c1c | #f8fafc | Error message on the page    | 6.18:1 | Pass |
| #b91c1c | #ffffff | Error message on a card      | 6.47:1 | Pass |
| #1e293b | #f0fdfa | Text of a marked (done) card | 14.03:1| Pass |
| | | | | |

### 7.3 Code scan

```text
grep -nE 'innerHTML|alert\(|localStorage|sessionStorage|document.cookie|\bvar\b' site/*.js
(No output)

grep -nE 'onclick=|style=' site/*.html
(No output)

grep -n '!important' site/styles.css
(No output)

grep -n 'fetch(' site/*.js
site/app.js:116:    const response = await fetch("data.json");
site/home.js:61:    const response = await fetch("data.json");
```

### 7.4 Validators and screenshots

- **Home page (HTML):** 
Passed with no errors or warnings.
![Home HTML validation](screenshots/m2/home-validation.png)

- **Core page (HTML):** 
Passed with no errors or warnings.
![Core HTML validation](screenshots/m2/core-validation.png)

- **What the W3C CSS Validator said (and whether any warning matters):** The stylesheet passed CSS validation with zero errors and four warnings. Three warnings were related to CSS variables, which the validator cannot statically check. The fourth warning was about the button hover background and border using the same colour intentionally. No changes were required.
![CSS validation results](screenshots/m2/css-validation.png)

> Embed your screenshots: `screenshots/m2/home-1280.png`, `screenshots/m2/core-375.png`, `screenshots/m2/core-1280.png`, and `screenshots/m2/core-error-375.png` (a form error on show).

![Home page at 1280px](screenshots/m2/home-1280.png)

![Browse Updates at 375px](screenshots/m2/core-375.png)

![Browse Updates at 1280px](screenshots/m2/core-1280.png)

![Form validation error at 375px](screenshots/m2/core-error-375.png)

---

## Part 8: Git and GitHub

**Repository:** https://github.com/rishabhssworld/studio-project-1
**Issue #3 (closed):** https://github.com/rishabhssworld/studio-project-1/issues/3
**Issue #4 (closed):** https://github.com/rishabhssworld/studio-project-1/issues/4
**Issue #5 (closed):** https://github.com/rishabhssworld/studio-project-1/issues/5
**Merged Pull Request, Show:** https://github.com/rishabhssworld/studio-project-1/pull/8
**Merged Pull Request, Find:** https://github.com/rishabhssworld/studio-project-1/pull/9
**Merged Pull Request, Add:** https://github.com/rishabhssworld/studio-project-1/pull/10
**Merged Pull Request, Polish:** https://github.com/rishabhssworld/studio-project-1/pull/11
**Three open issues for the server milestone:** https://github.com/rishabhssworld/studio-project-1/issues/12, https://github.com/rishabhssworld/studio-project-1/issues/13, https://github.com/rishabhssworld/studio-project-1/issues/14
**Release v0.2.0:** https://github.com/rishabhssworld/studio-project-1/releases/tag/v0.2.0

```text
(git log v0.1.0..HEAD --oneline | wc -l)
(base) rishabhbhutani@MacBookPro studio-project-1 % git log v0.1.0..HEAD --oneline | wc -l
      24
```
```text
(git log v0.1.0..HEAD --format='%ad' --date=short | sort -u | wc -l)
(base) rishabhbhutani@MacBookPro studio-project-1 % git log v0.1.0..HEAD --format='%ad' --date=short | sort -u | wc -l
       3
```
The project exceeds the minimum requirement of 20 commits.
However, development took place across three distinct days
rather than the required four days. This is one area where
I could improve my time management and development consistency.

```text
(base) rishabhbhutani@MacBookPro studio-project-1 % git tag
v0.1.0
v0.2.0
```
```text
(git branch -a)
(base) rishabhbhutani@MacBookPro studio-project-1 % git branch -a
  feature/add-items
  feature/find-items
  feature/html-pages
  feature/polish
  feature/responsive-css
  feature/show-items
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/feature/add-items
  remotes/origin/feature/find-items
  remotes/origin/feature/html-pages
  remotes/origin/feature/polish
```
```text
(git log --oneline --graph --all | head -25)
(base) rishabhbhutani@MacBookPro studio-project-1 % git log --oneline --graph --all | head -25
*   a831341 Merge pull request #11 from rishabhssworld/feature/polish
|\  
| * 23302bd Document validation results and responsive screenshots
| * 286b730 Complete accessibility and JavaScript fallback checks
|/  
* 8407139 Complete functional testing and responsive layout checks
* 7c10a61 Document Add feature merge and commit count
*   2751520 Merge pull request #10 from rishabhssworld/feature/add-items
|\  
| * d2b8340 Document form validation and review tests
| * 7d27473 Implement validated update form and review tally
|/  
* 3b0d297 Document Find feature merge and pace check
*   21a621e Merge pull request #9 from rishabhssworld/feature/find-items
|\  
| * c8d65c8 Document search tests and bonus filtering feature
| * 454512d Implement live search and combined pathway filters
|/  
* c1b5b4d Document Show feature merge and commit count
*   ac8fa89 Merge pull request #8 from rishabhssworld/feature/show-items
|\  
| * 9ef6fd3 Document fetch tests and breakpoint observations
| * 5c5a25b Display three latest selection updates on home page
| * 60dd6c1 Fetch and dynamically render selection updates
| * 0b127c2 Create selection update JSON data and document network tests
```

---

## Part 9: Reflection

> Two to four sentences each, about your own project.

1. **Async:** I learned how to use async/await and fetch() to load immigration selection updates from a local JSON file. I also implemented error handling so users receive a message if the data cannot be loaded.
2. **Data and page:** I learned how to store structured records in an array and dynamically display them using JavaScript and DOM methods. The same dataset supports the Home page, search, filtering and review functionality.
3. **Validation:** I implemented validation to prevent missing or invalid information from being added. I also tested HTML-like text to confirm that user input is displayed as plain text rather than interpreted as HTML.
4. **The hardest bug:** The hardest bug was the review tally not updating correctly. I discovered that updateTally() was placed after a return statement inside the filter callback, making it unreachable. Moving it outside the callback fixed the problem.
5. **Plan against result:** I successfully implemented the Show, Find and Add features, including combined search and dropdown filtering. However, the eligibility requirements and points calculators from my original project idea remain future improvements.
6. **Next milestone (what changes when `data.json` becomes a server address):** For the next milestone, I plan to implement a server-side API, persistent storage and administrator authentication. These improvements will allow authorized users to manage selection updates permanently and securely.
7. **Tools (including any AI tool, and what I did myself):** I used VS Code, Live Server, Chrome DevTools, Git, GitHub and W3C validators throughout this milestone. I used ChatGPT for implementation guidance, code assistance, debugging and documentation. I personally implemented the changes in my project, ran the tests, captured screenshots and managed the commits, branches and pull requests.

### Self-assessment

| Area | Points | My score | One line of justification |
|---|---|---|---|
| Behaviour plan and data | 10 | 10 |
| Show feature | 20 | 20 |
| Find feature | 15 | 15 |
| Add feature | 20 | 20 |
| Testing and debugging | 10 | 10 |
| Quality and accessibility | 5 | 5 |
| Git and GitHub workflow | 15 | 13 |
| Reflection and completeness | 5 | 5 |
| **Total** | **100** | **98** |

## Bonus (optional)

- **Level up (+3):** which one, the code, and a Console proof: I implemented combined program and stream dropdown filtering with live text search. Selecting RCIP and searching for Sudbury displayed two records. Selecting Sudbury - Intake 1 reduced the results to one record.
- **Live site (+2):** https://...
