# Content Creation Guide

This guide helps you create effective educational exercises, regardless of subject area.

## The Exercise Structure

Every exercise has these components:

```javascript
{
  id: "w1d1-1",                    // Unique identifier
  title: "Exercise Title",         // Short, descriptive name
  difficulty: "Easy",              // Easy, Medium, or Hard
  points: 10,                      // Point value
  description: "Brief summary",    // One-line description

  explanation: {                   // Expandable "Learn" section
    title: "Concept Name",
    concept: "Detailed explanation...",
    example: "Code or content example...",
    keyPoints: ["Point 1", "Point 2", "Point 3"]
  },

  prompt: "Instructions...",       // What students should do
  starterCode: "// Starting code", // Initial code/content
  solutionCode: "// Solution",     // Correct answer
  hints: ["Hint 1", "Hint 2", "Hint 3"],

  vocabularyTerms: ["term1", "term2"],  // Linked vocabulary
  resources: [{ title: "...", url: "..." }]
}
```

## Writing Good Prompts

### The Formula

```
CONTEXT + TASK + REQUIREMENTS + EXPECTED OUTPUT
```

### Example

**Poor:** "Make an array."

**Better:** "Create an array of colors."

**Best:**
```
You're building a color palette tool for an art application.

Create an array called `palette` containing exactly 5 color values.
Use a for loop to display each color as a rectangle on the canvas,
arranged horizontally with 10 pixels between each rectangle.

Your output should show 5 colored rectangles in a row.
```

## Writing Progressive Hints

Use the 3-hint model:

| Hint | Purpose | Example |
|------|---------|---------|
| **1** | Direction | "Use a loop to visit each element" |
| **2** | Method | "Inside the loop, add each value to a running total" |
| **3** | Syntax | "Use: sum += numbers[i];" |

## Difficulty Levels

### Easy (10 points)
- 1 concept
- Step-by-step guidance
- Variable names provided
- 3-8 lines of solution

### Medium (15-20 points)
- 2-3 concepts combined
- General guidance
- Some names provided
- 10-20 lines of solution

### Hard (25-30 points)
- 4+ concepts integrated
- Minimal guidance
- Student designs solution
- 20+ lines of solution

## Writing Explanations

### Structure
1. **What it is** (1-2 sentences)
2. **Why it's useful** (1-2 sentences)
3. **How it works** (2-4 sentences)
4. **When to use it** (1-2 sentences)

### Key Points (3-5 items)
- One syntax reminder
- One common use case
- One mistake to avoid
- One connection to other concepts

## Subject-Specific Tips

### Programming/CS
- Use realistic variable names
- Show visual output when possible
- Connect to real applications

### Math
- Include units where applicable
- Connect formulas to visualizations
- Use realistic data values

### Science
- Base exercises on real phenomena
- Use actual scientific data
- Connect to experimental design

### Language Arts
- Use interesting text samples
- Vary the types of analysis
- Connect to writing skills

### Social Studies
- Use primary source data
- Include multiple perspectives
- Connect to data visualization

## Quality Checklist

Before publishing an exercise:

- [ ] Prompt is clear and specific
- [ ] Starter code runs without errors
- [ ] Solution code is correct
- [ ] Hints progress from general to specific
- [ ] Explanation teaches the concept
- [ ] Difficulty matches the complexity
- [ ] Points align with difficulty

## Using Claude for Content Creation

Ask Claude to help with:

```
"Create an exercise about [topic] for [grade level] students.
The exercise should be [difficulty] and take about [time] to complete.
Include an explanation, 3 hints, and connect to [standard]."
```

Claude understands the exercise format and can generate complete exercises
that you can then review and customize.

## More Resources

See the skill files in `.claude/skills/` for detailed templates:
- `write-exercise-prompt.md`
- `create-hints-progression.md`
- `write-explanations.md`
- `difficulty-calibration.md`
- `curriculum-alignment.md`
