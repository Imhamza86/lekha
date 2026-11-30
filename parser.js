/*
 * Lekha transaction phrase parser.
 * Deliberately conservative: unclear entries are rejected for human review.
 * This is a small deterministic parser, not a general-purpose language model.
 */
(function (root) {
  "use strict";

  const DEFAULT_NOTES = {
    sale: "Cash sale",
    expense: "Business expense",
    credit: "Customer credit",
    payment: "Udhaar received"
  };

  const AMOUNT_PATTERNS = [
    { pattern: /(\d+(?:\.\d+)?)\s*(?:thousand|k)\b/i, multiplier: 1000 },
    { pattern: /(\d+(?:\.\d+)?)\s*(?:lakh|lac)\b/i, multiplier: 100000 },
    { pattern: /(\d+(?:\.\d+)?)\s*(?:रुपये|रुपया|रु|rs\.?|rupees?)\b/i, multiplier: 1 },
    { pattern: /₹\s*(\d+(?:\.\d+)?)/i, multiplier: 1 },
    { pattern: /(\d+(?:\.\d+)?)/, multiplier: 1 }
  ];

  const INTENT_PATTERNS = [
    { type: "payment", pattern: /udhaar.*(wapas|mil|jama)|paid.*udhaar|received.*udhaar|वापस.*मिले|उधार.*वसूल|परत.*मिळाले|उधारी.*परत/i },
    { type: "credit", pattern: /udhaar|उधार|उधारी|credit|खाते में|उधार दिले|उधार दिला/i },
    { type: "expense", pattern: /kharcha|expense|spent|खर्च|खरेदी|खरीद|बिल भर/i },
    { type: "sale", pattern: /sale|sales|bikri|विक्री|बेच|बिक्री|माल गया/i }
  ];

  function parseAmount(input) {
    const normalized = String(input).toLowerCase().replace(/,/g, "");
    for (const candidate of AMOUNT_PATTERNS) {
      const match = normalized.match(candidate.pattern);
      if (!match) continue;
      const amount = Number(match[1]) * candidate.multiplier;
      if (!Number.isFinite(amount) || amount <= 0) return null;
      return Math.round(amount * 100) / 100;
    }
    return null;
  }

  function detectType(input) {
    for (const candidate of INTENT_PATTERNS) {
      if (candidate.pattern.test(input)) return candidate.type;
    }
    return null;
  }

  function cleanNote(input) {
    return String(input)
      .replace(/[₹,]/g, " ")
      .replace(/\b\d+(?:\.\d+)?\b/g, " ")
      .replace(/\s+/g, " ")
      .replace(/(आज|aaj|today|रुपये|रुपया|रु|rs\.?|rupees?|की बिक्री हुई|बिक्री हुई|का खर्च हुआ|खर्च हुआ|की|हुई)/gi, " ")
      .trim()
      .slice(0, 55);
  }

  function parseEntry(input) {
    const raw = String(input || "").trim();
    if (!raw) return { error: "Please say or type a transaction first." };
    const amount = parseAmount(raw);
    if (!amount) return { error: "I could not find a clear amount. Please add the amount, then review again." };
    const type = detectType(raw);
    if (!type) return { error: "Was this a sale, expense, udhaar given, or udhaar received? Please say it clearly." };
    const note = cleanNote(raw);
    return { type, amount, note: note || DEFAULT_NOTES[type] };
  }

  const api = { parseAmount, detectType, cleanNote, parseEntry };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LekhaParser = api;
})(typeof window !== "undefined" ? window : globalThis);
