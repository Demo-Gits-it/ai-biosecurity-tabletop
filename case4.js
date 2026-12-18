// Case 4 · International case. Same for every country.
// shortcut: PLACEHOLDER — reuses Case 3A (India) content and the Case 3 rubric until the
// real international case document arrives. Replace `data` (and criteria/bands if its rubric differs).
const CASE4 = {
  name: "International Case",
  placeholder: true,
  story: CASE3.story,
  criteria: CASE3.criteria,
  bands: CASE3.bands,
  data: { ...CASE3.countries.India, code: "4", title: "International case (placeholder: uses Case 3A content)" },
};
