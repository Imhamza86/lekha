const test = require("node:test");
const assert = require("node:assert/strict");
const { parseAmount, parseEntry, detectType } = require("../parser.js");

test("parses plain rupee amounts", () => {
  assert.equal(parseAmount("₹1,250 sale"), 1250);
  assert.equal(parseAmount("300 rupees"), 300);
  assert.equal(parseAmount("75.50 रुपये"), 75.5);
});

test("supports thousand and lakh shorthand", () => {
  assert.equal(parseAmount("2k sale"), 2000);
  assert.equal(parseAmount("1.5 lakh sale"), 150000);
});

test("rejects missing and non-positive amounts", () => {
  assert.equal(parseAmount("no amount here"), null);
  assert.equal(parseAmount("0 rupees"), null);
});

test("recognizes common Hindi sale phrase", () => {
  assert.deepEqual(parseEntry("आज 500 रुपये की बिक्री हुई"), {
    type: "sale",
    amount: 500,
    note: "Cash sale"
  });
});

test("recognizes Hindi expense phrase", () => {
  const result = parseEntry("आज 200 रुपये खर्च हुए");
  assert.equal(result.type, "expense");
  assert.equal(result.amount, 200);
});

test("recognizes Hinglish customer credit", () => {
  const result = parseEntry("Ramesh ko 300 rupaye udhaar diye");
  assert.equal(result.type, "credit");
  assert.equal(result.amount, 300);
  assert.match(result.note, /Ramesh/);
});

test("recognizes repayment before generic credit", () => {
  assert.equal(detectType("Ramesh ne udhaar wapas diya"), "payment");
});

test("refuses unclear transaction intent", () => {
  assert.match(parseEntry("500 rupees").error, /sale, expense/);
});

test("refuses unclear amount", () => {
  assert.match(parseEntry("aaj sale hui").error, /clear amount/);
});

test("handles empty input safely", () => {
  assert.match(parseEntry("").error, /transaction first/);
});
