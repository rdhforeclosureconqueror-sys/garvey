"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { createBridge } = require("../public/garvey-learning/garvey-activity-bridge");
const { validateEvent } = require("../learning-science/garveyActivityEvidenceRepository");

test("equal-groups practice enters the server contract with support and task context", () => {
  const bridge = createBridge({ activityId: "rainbow-math" });
  bridge.record("answer_submitted", { taskId: "practice_crystal_sharing", skillId: "equal_groups", attemptNumber: 1, outcome: "correct", supportUsed: ["hint"], practiceTags: ["sequencing"] });
  const [event] = bridge.snapshot().events;
  assert.equal(event.academic.skill_area, "mathematics");
  assert.deepEqual(event.executive_practice.support_used, ["hint"]);
  assert.ok(validateEvent(event));
  assert.equal(validateEvent({ ...event, academic: { ...event.academic, skill_area: "grammar" } }), null);
});
