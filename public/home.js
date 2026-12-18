/* ==========================================================
   Home page script (Studio Project 1, Final Submission)
   Shows the three latest selection updates from the server.
   Copying buildCard from app.js is fine for now.
   ========================================================== */

/* 1. ELEMENTS */
const latestList = document.querySelector("#latest-list"); // the <ul> for the Latest recorded selection updates
const latestStatus = document.querySelector("#latest-status"); // the <p> for status messages (loading, errors, etc.)

/* 2. BUILD ONE CARD */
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

/* 3. LOAD AND SHOW THE FIRST THREE (use slice) */
async function loadLatestItems() {
  latestStatus.textContent = "Loading selection updates...";

  try {
    const response = await fetch("/updates");

    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }

    const items = await response.json();

    items.sort((a, b) => b.date.localeCompare(a.date));

    const latestItems = items.slice(0, 3);

    latestList.textContent = "";

    for (const item of latestItems) {
      latestList.appendChild(buildCard(item));
    }

    if (latestItems.length === 0) {
      latestStatus.textContent = "No selection updates available.";
    } else {
      latestStatus.textContent = "";
    }
  } catch (error) {
    console.error(error);
    latestStatus.textContent =
      "Unable to load selection updates. Please try again later.";
  }
}

/* 4. START */
loadLatestItems();
