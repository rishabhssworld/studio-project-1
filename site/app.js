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

    populateStreams();
    filterItems();

    const params = new URLSearchParams(window.location.search);
    const program = params.get("program");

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

/* 7. ADD (submit event, preventDefault, validate in order, push to items) */

/* 8. MARK AND TALLY (toggle the true/false field, rewrite the tally line) */

/* 9. START (call your load function once, at the bottom) */
loadItems();
