/**
 * TEMPLATE: Exercise Data Structure
 *
 * Copy this file and rename to: {your-module}-exercises.js
 * Replace all {placeholders} with your content.
 */

export const templateExercises = {
  week1: {
    title: "Week 1: {Week Title}",
    bigIdea: "{The core concept students will understand by the end of this week}",
    objectives: [
      "{Learning objective 1}",
      "{Learning objective 2}",
      "{Learning objective 3}"
    ],
    days: [
      {
        day: 1,
        title: "{Day 1 Title}",
        objective: "{What students will learn today}",
        exercises: [
          {
            id: "w1d1-1",
            title: "{Exercise Title}",
            difficulty: "Easy", // Easy, Medium, or Hard
            points: 10,
            description: "{Brief one-line description}",

            explanation: {
              title: "{Concept Being Taught}",
              concept: `{Detailed explanation of the concept.

This should be 2-4 paragraphs covering:
- What the concept is
- Why it's useful
- How it works
- When to use it}`,
              example: `// Example code (different from the exercise!)
{Demonstrate the concept with a different scenario}`,
              keyPoints: [
                "{Syntax or format reminder}",
                "{Common use case}",
                "{Mistake to avoid}",
                "{Connection to other concepts}"
              ]
            },

            prompt: `{Clear instructions for what the student should do.

Include:
- Context (optional but recommended)
- The specific task
- Requirements/constraints
- What the output should look like}`,

            starterCode: `// Starter code for students
// Include structure and comments to guide them

function setup() {
  // TODO: {What students should add}
}`,

            solutionCode: `// Complete solution
// This is shown when student clicks "Show Solution"

function setup() {
  // Solution implementation
}`,

            hints: [
              "{Hint 1: General direction without giving away method}",
              "{Hint 2: Specific technique or approach to use}",
              "{Hint 3: Nearly complete guidance with key syntax}"
            ],

            vocabularyTerms: ["{term-id-1}", "{term-id-2}"],

            resources: [
              { title: "{Resource Name}", url: "{https://...}" }
            ],

            // Optional fields
            rubric: {
              "Functionality (40%)": "{Criteria}",
              "Code Quality (30%)": "{Criteria}",
              "Creativity (30%)": "{Criteria}"
            },
            isProject: false,
            isCapstone: false
          },
          {
            id: "w1d1-2",
            title: "{Second Exercise}",
            difficulty: "Easy",
            points: 10,
            description: "{Description}",
            // ... continue with same structure
            explanation: { title: "", concept: "", example: "", keyPoints: [] },
            prompt: "",
            starterCode: "",
            solutionCode: "",
            hints: [],
            vocabularyTerms: [],
            resources: []
          }
        ],
        exitTicket: "{Reflection question for students at the end of the day}"
      },
      {
        day: 2,
        title: "{Day 2 Title}",
        objective: "{Day 2 objective}",
        exercises: [
          // Add day 2 exercises...
        ]
      }
      // Add more days...
    ]
  },
  week2: {
    title: "Week 2: {Week Title}",
    bigIdea: "{Week 2 big idea}",
    days: [
      // Add week 2 days and exercises...
    ]
  }
  // Add more weeks as needed...
};

// ============================================================
// HELPER FUNCTIONS - Copy these to your module
// ============================================================

/**
 * Get all exercises for a specific week
 */
export function getTemplateWeekExercises(weekKey) {
  return templateExercises[weekKey] || null;
}

/**
 * Find a specific exercise by ID
 */
export function getTemplateExerciseById(exerciseId) {
  for (const weekKey of Object.keys(templateExercises)) {
    const week = templateExercises[weekKey];
    for (const day of week.days) {
      const exercise = day.exercises.find(ex => ex.id === exerciseId);
      if (exercise) return exercise;
    }
  }
  return null;
}

/**
 * Get total number of weeks
 */
export function getTemplateWeekCount() {
  return Object.keys(templateExercises).length;
}

/**
 * Get total number of exercises across all weeks
 */
export function getTemplateTotalExercises() {
  let total = 0;
  for (const weekKey of Object.keys(templateExercises)) {
    for (const day of templateExercises[weekKey].days) {
      total += day.exercises.length;
    }
  }
  return total;
}

/**
 * Get total possible points
 */
export function getTemplateTotalPoints() {
  let total = 0;
  for (const weekKey of Object.keys(templateExercises)) {
    for (const day of templateExercises[weekKey].days) {
      for (const exercise of day.exercises) {
        total += exercise.points;
      }
    }
  }
  return total;
}
