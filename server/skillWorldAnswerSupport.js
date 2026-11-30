"use strict";

function summarizeAnswerSupport(snapshot) {
  if (typeof snapshot === "string") {
    try { snapshot = JSON.parse(snapshot); } catch { snapshot = null; }
  }
  const counts = { submitted: 0, correct_with_help: 0, incorrect_with_help: 0, no_recorded_help: 0, support_unknown: 0, revealed: 0 };
  const mission = Object.values(snapshot?.answeredByZoneQuestion || {});
  const drill = Object.values(snapshot?.drill?.levelAnswers || {});
  for (const answer of [...mission, ...drill]) {
    if (!answer || typeof answer !== "object") continue;
    if (answer.revealed === true) { counts.revealed++; continue; }
    if (answer.submitted !== true || typeof answer.correct !== "boolean") continue;
    counts.submitted++;
    const help = answer.help_openings_before_submission;
    if (!Number.isInteger(help) || help < 0) counts.support_unknown++;
    else if (help === 0) counts.no_recorded_help++;
    else if (answer.correct) counts.correct_with_help++;
    else counts.incorrect_with_help++;
  }
  return counts;
}

module.exports = { summarizeAnswerSupport };
