/**
 * TEMPLATE: Vocabulary Data Structure
 *
 * Copy this file and rename to: {your-module}-vocabulary.js
 * Add terms that will appear as clickable tags in exercises.
 */

export const templateVocabulary = {
  week1: {
    title: "Week 1: {Week Title}",
    terms: [
      {
        id: "term-id-1",
        term: "{Term Name}",
        definition: "{Clear, student-friendly definition of the term}",
        example: `// Code or content example showing the term in use
{example content}`,
        relatedTerms: ["other-term-id"],
        week: 1,
        day: 1
      },
      {
        id: "term-id-2",
        term: "{Another Term}",
        definition: "{Definition}",
        example: "{Example}",
        relatedTerms: [],
        week: 1,
        day: 1
      }
      // Add more terms...
    ]
  },
  week2: {
    title: "Week 2: {Week Title}",
    terms: [
      // Week 2 terms...
    ]
  }
  // Add more weeks...
};

// ============================================================
// HELPER FUNCTIONS
// ============================================================

/**
 * Find a vocabulary term by ID across all weeks
 */
export function getTemplateVocabularyById(termId) {
  for (const weekKey of Object.keys(templateVocabulary)) {
    const week = templateVocabulary[weekKey];
    const term = week.terms.find(t => t.id === termId);
    if (term) return term;
  }
  return null;
}

/**
 * Get all terms for a specific week
 */
export function getTemplateVocabularyByWeek(weekKey) {
  return templateVocabulary[weekKey]?.terms || [];
}

/**
 * Get all vocabulary terms as a flat array
 */
export function getAllTemplateVocabulary() {
  const allTerms = [];
  for (const weekKey of Object.keys(templateVocabulary)) {
    allTerms.push(...templateVocabulary[weekKey].terms);
  }
  return allTerms;
}

/**
 * Search vocabulary by term name or definition
 */
export function searchTemplateVocabulary(query) {
  const lowerQuery = query.toLowerCase();
  const allTerms = getAllTemplateVocabulary();
  return allTerms.filter(term =>
    term.term.toLowerCase().includes(lowerQuery) ||
    term.definition.toLowerCase().includes(lowerQuery)
  );
}
