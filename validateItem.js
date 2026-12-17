/* ==========================================================
   validateItem.js (Final Submission, Part 2)
   Checks the data that arrives at the server.
   Returns the message for the FIRST problem it finds,
   or "" (an empty string) when everything is fine.
   Use the same rules and the same exact messages as the
   Add form in your Milestone 2 spec.
   ========================================================== */

function validateItem(body) {
  if (!body || !["Express Entry", "OINP", "RCIP"].includes(body.program)) {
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
