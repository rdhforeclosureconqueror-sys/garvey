const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Renderer = require("../../../public/gamehub/skill-world/engine/skill-world-renderer");
const Help = globalThis.SkillWorldGuidedHelp;
const ids = ["G5M_OA_001","G5M_NBT_001","G5M_NBT_002","G5M_NBT_003","G5M_FR_001","G5M_FR_002","G5M_FR_003","G5M_MD_001","G5M_GM_001","G5M_GM_002"];
for (const id of ids) {
  const pkg = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../../../public/gamehub/skill-world/content", id + ".skill-package.v1.json"), "utf8"));
  test(id + " provides worked Help throughout all five banks", () => {
    assert.equal(pkg.level_banks.length, 5);
    for (const bank of pkg.level_banks) {
      assert.equal(bank.questions.length, 10);
      for (const question of bank.questions) {
        const example = Help.example(question);
        assert.ok(example?.problem, question.question_id);
        assert.ok(example.steps.length >= 4, question.question_id);
        assert.notEqual(example.problem.toLowerCase(), question.prompt.toLowerCase());
        const html = Renderer.guidedHintHtml(question, pkg);
        assert.match(html, /guided-help/);
        assert.match(html, /<details>/);
      }
    }
  });
}
test("mission feedback permits a correct retry and prevents duplicate success", () => {
  const state = Renderer.createState();
  const q = { question_id:"G5M_NBT_002_retry", correct_answer:"8", question_type:"short_answer" };
  assert.equal(Renderer.submitAnswer(state, "practice", q, "7").correct, false);
  assert.equal(Renderer.submitAnswer(state, "practice", q, "8").correct, true);
  Renderer.submitAnswer(state, "practice", q, "8");
  assert.equal(state.attempts, 2);
  assert.equal(state.correct, 1);
  assert.equal(state.stars, 1);
  assert.equal(state.answeredByZoneQuestion["practice:"+q.question_id].attempts, 2);
});
test("answer reveal after an incorrect response is saved and closes further scoring", () => {
  const state = Renderer.createState();
  const q = { question_id:"G5M_FR_001_reveal",correct_answer:"1/2",question_type:"short_answer" };
  Renderer.submitAnswer(state, "practice", q, "1/3");
  Renderer.showAnswerAndContinue(state, "practice", q);
  assert.equal(state.answeredByZoneQuestion["practice:"+q.question_id].revealed, true);
  Renderer.submitAnswer(state, "practice", q, "1/2");
  assert.equal(state.correct, 0);
  assert.equal(state.attempts, 1);
});

test("geometry levels match their declared triangle, quadrilateral and hierarchy focus", () => {
  const pkg = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../../../public/gamehub/skill-world/content/G5M_GM_002.skill-package.v1.json"), "utf8"));
  assert.ok(pkg.level_banks[1].questions.every(q => /triangle/i.test(q.prompt)));
  assert.ok(pkg.level_banks[1].questions.some(q => q.correct_answer === "scalene"));
  assert.ok(pkg.level_banks[2].questions.some(q => q.correct_answer === "parallelogram"));
  assert.ok(pkg.level_banks[3].questions.some(q => q.correct_answer === "rhombus"));
  assert.equal(new Set(pkg.level_banks.slice(1,4).flatMap(b => b.questions.map(q => q.prompt))).size, 30);
});
