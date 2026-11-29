import test from "node:test";
import assert from "node:assert/strict";
import {
  compute,
  defaults,
  resultMarkup,
  resultText,
  calendarFile,
} from "../public/tools/reading-challenge.mjs";
test("Family Reading Challenge generates a printable default result", () => {
  const result = compute(defaults);
  assert.ok(result.headline);
  assert.ok(resultMarkup(result).includes("<h2>"));
  assert.ok(resultText(result).length > 40);
  assert.deepEqual(result, compute(defaults));
  if (result.events) {
    const ics = calendarFile(result.events);
    assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n"));
    assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, result.events.length);
  }
});

test("Known examples and edge cases", () => {
  const result = compute(defaults);
  assert.equal(result.metrics[2].value, 75);
  assert.equal(result.checklist.length, 5);
  assert.equal(compute({ ...defaults, days: 7 }).checklist.length, 7);
});
