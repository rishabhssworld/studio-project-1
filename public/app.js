/* ==========================================================
   Core page script (Studio Project 1, Milestone 2)
   Fill in the sections in order. Commit after each one.
   Plain JavaScript only. const first. === always.
   Text from the file or from a visitor goes in with textContent.
   ========================================================== */

/* 1. ELEMENTS (all your const lines together; the ids must match your HTML) */
const itemList = document.querySelector("#item-list");
const listStatus = document.querySelector("#list-status");
const itemSearch = document.querySelector("#item-search");
const programSelect = document.querySelector("#program");
const streamSelect = document.querySelector("#stream");
const filterForm = document.querySelector("#filter-form");
const resultCount = document.querySelector("#result-count");
const noResults = document.querySelector("#no-results");
const addForm = document.querySelector("#add-form");
const addProgram = document.querySelector("#add-program");
const addStream = document.querySelector("#add-stream");
const addDate = document.querySelector("#add-date");
const addInvitations = document.querySelector("#add-invitations");
const addScore = document.querySelector("#add-score");
const addSource = document.querySelector("#add-source");
const formMessage = document.querySelector("#form-message");
const tally = document.querySelector("#tally");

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
  score.textContent = "Cutoff score: " + (item.cutoffscore ?? "Not published");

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

  card.classList.toggle("done", item.reviewed); //done is the class that will be applied to the card when the item is marked as reviewed

  //Whenever the user clicks the button, It reverse the review status and update the website to reflect the new state
  reviewButton.addEventListener("click", () => {
    item.reviewed = !item.reviewed;
    filterItems();
  });

  card.appendChild(reviewStatus);
  card.appendChild(reviewButton);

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

/* 4. SHOW THE LIST (empty the list, then add one card per item) */
function renderItems(list) {
  itemList.textContent = ""; //removes previous diplayed cards to remove the duplication of cards when filtering

  for (const item of list) {
    itemList.appendChild(buildCard(item));
  }
}

/* 5. LOAD THE DATA (async function, fetch, response.ok, try/catch) */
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

/* 6. FIND (filterItems: trim, lowercase, includes, count, no-match message) */

//The purpose of this function is to dynamically update the stream dropdown based on the selected immigration program
function populateStreams() {
  streamSelect.textContent = "";

  const allOption = document.createElement("option");
  allOption.value = ""; //<option value="">All streams and categories</option>
  allOption.textContent = "All streams and categories";
  streamSelect.appendChild(allOption);

  const selectedProgram = programSelect.value;

  //The filter() method goes through every record in the items array and keeps records that satisfy at least one of these conditions:
  //- selectedProgram === "" — no specific program is selected.
  //- item.program === selectedProgram — the record belongs to the selected program.
  //- || — means OR.
  const streamItems = items.filter(
    (item) => selectedProgram === "" || item.program === selectedProgram,
  );

  const streams = [...new Set(streamItems.map((item) => item.stream))];
  //... are called the spread operator. Here, they convert the Set's values into an array

  for (const stream of streams) {
    const option = document.createElement("option");
    option.value = stream;
    option.textContent = stream;
    streamSelect.appendChild(option);
  }
}

function filterItems() {
  const search = itemSearch.value.trim().toLowerCase(); //itemSearch refers to the search box in html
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
    //noResults is the <p> element that displays the message "No selection updates match your search."
    "hidden",
    filteredItems.length > 0 || items.length === 0,
  );

  updateTally();
}

itemSearch.addEventListener("input", filterItems);

programSelect.addEventListener("change", () => {
  populateStreams();
  filterItems();
});

streamSelect.addEventListener("change", filterItems);

filterForm.addEventListener("submit", (event) => {
  event.preventDefault(); //prevent the page from refreshing
  filterItems();
});

/* 7. ADD (submit event, preventDefault, validate in order, push to items) */
function showError(field, message) {
  formMessage.textContent = message;
  field.focus(); //focus() method sets focus on the specified element, if it can be focused.
}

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

/* 8. MARK AND TALLY (toggle the true/false field, rewrite the tally line) */
function updateTally() {
  const reviewedCount = items.filter((item) => item.reviewed).length;

  tally.textContent =
    "Reviewed: " +
    reviewedCount +
    " of " +
    items.length +
    " selection updates.";
}

/* 9. START (call your load function once, at the bottom) */
loadItems();
