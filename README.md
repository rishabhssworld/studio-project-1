# PR Pathway Hub

PR Pathway Hub is a full-stack web application that helps people exploring Canadian permanent residence pathways browse and search historical immigration selection updates.

## Live Demo

https://pr-pathway-hub.onrender.com

The application is hosted on Render's free plan. The service may sleep after 15 minutes of inactivity, and the first request after inactivity may take about a minute.

The free PostgreSQL database expires on January 16, 2027.

## Features

- Browse historical Express Entry, OINP and RCIP selection updates.
- Display the three latest recorded updates on the Home page.
- Search selection updates by program or stream.
- Filter updates by program and stream.
- Display selection dates, invitation counts, cutoff scores and official-source links.
- Add new selection updates using a form.
- Remove selection updates.
- Validate submitted data on both the browser and server.
- Store added records and deletions permanently in PostgreSQL, for the lifetime of the database.
- Mark updates as reviewed during the current browser session.
- Display loading, empty, validation and error messages.
- Support mobile and desktop screen sizes.

## Built With

- HTML5, CSS3 and plain JavaScript (browser)
- Node.js and Express (server)
- PostgreSQL (database)
- pg (PostgreSQL connection and queries)
- dotenv (environment variables)
- nodemon (development server)
- Git and GitHub (version control)
- Render (deployment)

## API

| Method and path     | What it does                           | Success                                 | Errors                                     |
| ------------------- | -------------------------------------- | --------------------------------------- | ------------------------------------------ |
| GET /updates        | Return all selection updates           | 200 OK with a JSON array                | 500 Internal Server Error                  |
| POST /updates       | Validate and create a selection update | 201 Created with the new record as JSON | 400 Bad Request, 500 Internal Server Error |
| DELETE /updates/:id | Remove a selection update by ID        | 204 No Content                          | 400 Bad Request, 500 Internal Server Error |

The server validates submitted data before inserting it into the database. Parameterized SQL queries are used to protect against SQL injection.

Deleting a valid ID that does not exist also returns 204 No Content.

## Database

The PostgreSQL database contains a table named `updates`.

| Column      | Type    | Purpose                                      |
| ----------- | ------- | -------------------------------------------- |
| id          | SERIAL  | Automatically generated primary key          |
| program     | TEXT    | Immigration program name                     |
| stream      | TEXT    | Stream or selection category                 |
| date        | DATE    | Selection or intake closing date             |
| invitations | INTEGER | Invitations issued or candidates recommended |
| cutoffscore | INTEGER | Optional minimum selection score             |
| source      | TEXT    | Optional official-source URL                 |
| reviewed    | BOOLEAN | Review status, false by default              |

The table is created using `schema.sql`.

The `seed.sql` file inserts 10 initial historical selection updates.

## Running Locally

### Prerequisites

- Git
- Node.js and npm
- PostgreSQL

Ensure that PostgreSQL is installed and running.

On macOS, if PostgreSQL 17 was installed using Homebrew and its commands are not available in the terminal, run:

```bash
export PATH="$(brew --prefix postgresql@17)/bin:$PATH"
```

### Installation

1. Clone the repository.

```bash
git clone https://github.com/rishabhssworld/studio-project-1.git
cd studio-project-1
```

2. Install the project dependencies.

```bash
npm ci
```

3. Create a new local PostgreSQL database.

```bash
createdb -h localhost pr_pathway_hub
```

4. Create the database table and insert the starting records.

```bash
psql -h localhost -d pr_pathway_hub -v ON_ERROR_STOP=1 -f schema.sql
psql -h localhost -d pr_pathway_hub -v ON_ERROR_STOP=1 -f seed.sql
```

Run these initialization steps once on a new database.

5. Create an environment configuration file.

```bash
cp .env.example .env
```

Update `.env` with your own PostgreSQL connection details.

```text
DATABASE_URL=postgres://USER:PASSWORD@localhost:5432/pr_pathway_hub
DATABASE_SSL=false
PORT=3000
```

Replace USER and PASSWORD with your local PostgreSQL credentials. If your local PostgreSQL installation does not require a password, omit the password portion.

Do not commit the `.env` file.

6. Start the Express server.

```bash
npm start
```

7. Open the application in your browser.

http://localhost:3000

8. To verify that the API is working, open another terminal and run:

```bash
curl -i http://localhost:3000/updates
```

The API should return HTTP 200 and a JSON array of selection updates.

For development with automatic server restarts, use:

```bash
npm run dev
```

## Project Structure

```text
studio-project-1/
├── design/
│   ├── storyboard/
│   └── wireframes/
├── public/
│   ├── images/
│   ├── index.html
│   ├── updates.html
│   ├── styles.css
│   ├── app.js
│   ├── home.js
│   ├── data.json
│   └── data.example.json
├── screenshots/
│   ├── m2/
│   └── final/
├── .env.example
├── .gitignore
├── hello.js
├── index.js
├── validateItem.js
├── schema.sql
├── seed.sql
├── package.json
├── package-lock.json
├── notebook.md
├── notebook-m2.md
├── notebook-final.md
└── README.md
```

## How This Project Uses Each Course Outcome

| Outcome                                | Where it shows in this project                                                                         |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 1. HTTP, Git, GitHub, DevTools         | Git history, GitHub issues, pull requests, HTTP requests and Chrome DevTools                           |
| 2. Planning and scoping                | notebook.md, MoSCoW priorities, wireframes and storyboard                                              |
| 3. Semantic HTML, forms, accessibility | public/index.html and public/updates.html, semantic elements, form labels and accessibility attributes |
| 4. CSS and responsive design           | public/styles.css, Flexbox, Grid and responsive layouts                                                |
| 5. JavaScript, DOM, events             | public/app.js, dynamically generated cards, search, filters and event listeners                        |
| 6. Async JavaScript, fetch, JSON       | public/app.js and public/home.js, asynchronous API requests and JSON responses                         |
| 7. Node.js                             | hello.js, package.json, npm scripts and validateItem.js                                                |
| 8. Express                             | index.js, middleware, static files and GET, POST and DELETE routes                                     |
| 9. Database                            | schema.sql, seed.sql, PostgreSQL and parameterized SQL queries                                         |
| 10. Integration and debugging          | Browser-to-server-to-database integration, curl tests and debugging exercises in notebook-final.md     |
| 11. Deployment                         | Render web service, hosted PostgreSQL database and deployment logs                                     |
| 12. Presentation and documentation     | README.md, notebook-final.md, screenshots and final GitHub release                                     |

## Testing

The test plan and test results are documented in Sections 1.3 and 6.1 of notebook-final.md.

All 33 planned tests were marked as passed, covering API responses, input validation, database persistence, frontend functionality and error handling.

The application was also tested using Chrome DevTools, curl, PostgreSQL queries and HTML validation tools.

## Known Limitations

- The selection updates are historical records and are not automatically updated from government websites.
- Newly added records are not officially verified.
- The reviewed status is browser-only and resets when the page is refreshed.
- Authentication and administrator access control are not implemented. The application is an educational prototype, not a production-ready service.
- Detailed stream requirements and points calculators from the original project scope have not been completed.
- The free Render service may experience cold-start delays.
- The free PostgreSQL database expires on January 16, 2027.

## Future Work

1. Show when pathway information was last checked (Should). Build on the existing selection update records and official-source links by adding a last-checked date.

2. Filter updates by date (Should). Build on the existing program filters, stream filters and filterItems() function to support date ranges.

3. Save favourite streams on the device (Could). Build on the existing program and stream selection features by allowing users to save their favourite streams locally.

## Screenshots

### Live Home Page – Desktop

![Live Home page](screenshots/final/live-home-1280.png)

### Live Browse Updates Page – Desktop

![Live Browse Updates desktop](screenshots/final/live-core-1280.png)

### Live Browse Updates Page – Mobile

![Live Browse Updates mobile](screenshots/final/live-core-375.png)

### Successful POST Request

![Network POST 201](screenshots/final/network-post-201.png)

![POST request payload](screenshots/final/network-post-payload.png)

![POST response](screenshots/final/network-post-response.png)

### Render Deployment Logs

![Render logs](screenshots/final/render-log.png)

### PostgreSQL Query

![Database SELECT query](screenshots/final/db-select.png)

### Home Page HTML Validation

![Home page validation](screenshots/final/home-validation.png)

### Browse Updates HTML Validation

![Browse Updates validation](screenshots/final/core-validation.png)

## Author

Rishabh Bhutani. Studio Project 1, CMP3321 Web Development I.
