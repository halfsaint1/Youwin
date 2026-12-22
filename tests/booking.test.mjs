import { test } from "node:test";
import assert from "node:assert/strict";
import {
  slotsForDate,
  lagosTodayKey,
  bookableDates,
  slotInstant,
  isBookableSlot,
  monthGrid,
  addDays,
} from "../lib/booking.ts";

test("Lagos rollover, leap day and date validation", () => {
  assert.equal(lagosTodayKey(new Date("2026-12-31T23:01Z")), "2027-01-01");
  assert.equal(addDays("2028-02-28", 1), "2028-02-29");
  assert.equal(slotInstant("2026-02-29", "09:00"), null);
  assert.equal(
    slotInstant("2026-12-21", "09:00").toISOString(),
    "2026-12-21T08:00:00.000Z",
  );
  assert.equal(monthGrid("2026-12")[1], "2026-12-01");
});
test("two hours notice, Saturday, Sunday and 21-day boundary", () => {
  const now = new Date("2026-12-21T07:30Z");
  assert.equal(slotsForDate("2026-12-21", now)[0], "10:30");
  assert.equal(
    isBookableSlot("2026-12-21", "10:30", new Date(+now + 1)),
    false,
  );
  assert.equal(slotsForDate("2026-12-26", now).at(-1), "13:30");
  assert.equal(slotsForDate("2026-12-27", now).length, 0);
  assert.equal(slotsForDate("2027-01-11", now).length, 0);
  assert.equal(bookableDates(now).length, 18);
});
