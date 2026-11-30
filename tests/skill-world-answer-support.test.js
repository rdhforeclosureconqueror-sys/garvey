const test = require("node:test");
const assert = require("node:assert/strict");
const { summarizeAnswerSupport } = require("../server/skillWorldAnswerSupport");
test("saved outcomes retain support context and exclude answer reveals from submitted counts", () => {
  const result = summarizeAnswerSupport({
    answeredByZoneQuestion: {
      a: { submitted: true, correct: true, help_openings_before_submission: 1 },
      b: { submitted: true, correct: false, help_openings_before_submission: 2 },
      old: { submitted: true, correct: true },
      invalid: { submitted: true, correct: true, help_openings_before_submission: -1 },
      reveal: { submitted: true, correct: false, revealed: true, help_openings_before_submission: 3 }
    },
    drill: { levelAnswers: {
      a: { submitted: true, correct: true, help_openings_before_submission: 0 },
      unfinished: { submitted: false, correct: false }
    } }
  });
  assert.deepEqual(result, { submitted: 5, correct_with_help: 1, incorrect_with_help: 1, no_recorded_help: 1, support_unknown: 2, revealed: 1 });
  assert.equal(JSON.stringify(result).includes("answer:"), false);
});
test("legacy, invalid JSON and JSON snapshots are supported", () => {
  for (const value of [null, undefined, "", "{"]) assert.equal(summarizeAnswerSupport(value).submitted, 0);
  assert.equal(summarizeAnswerSupport(JSON.stringify({ answeredByZoneQuestion: { a: { submitted: true, correct: true } } })).support_unknown, 1);
});

test("parent journey projects support counts under the existing child and caregiver query", async () => {
  const { buildLearningJourney } = require("../server/learningJourneyService");
  let progressQuery;
  const snapshot = { answeredByZoneQuestion: { a: { answer: "private response", submitted: true, correct: true, help_openings_before_submission: 2 } } };
  const pool = { query: async (sql, params) => {
    if (sql.includes("FROM skill_world_progress")) {
      progressQuery = { sql, params };
      return { rows: [{ skill_id: "G5M_FR_001", child_id: "101", parent_profile_id: "55", state_snapshot: snapshot, status: "in_progress" }] };
    }
    return { rows: [] };
  } };
  const journey = await buildLearningJourney(pool, { childId: "101", parentProfileId: "55" });
  assert.match(progressQuery.sql, /parent_profile_id::text=\$2/);
  assert.deepEqual(progressQuery.params, ["101", "55"]);
  assert.equal(journey.history.skill_worlds[0].answer_support.correct_with_help, 1);
  assert.equal(JSON.stringify(journey).includes("private response"), false);
});
