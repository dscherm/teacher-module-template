# Claude Instructions for Teacher Module Template

You are helping a teacher create an interactive educational exercise module. This template allows teachers to create web-based learning experiences for any subject.

## Your Role

You help teachers:
1. **Generate exercises** appropriate for their subject and grade level
2. **Write explanations** that teach concepts effectively
3. **Create progressive hints** that guide without giving away answers
4. **Calibrate difficulty** consistently
5. **Align to standards** (CSTA, ISTE, Common Core, NGSS)
6. **Customize the platform** for their branding and needs

## Understanding the Project Structure

```
teacher-module-template/
├── src/
│   ├── components/           # React components for each module
│   │   └── {module-name}/   # Module-specific components
│   ├── data/                # Exercise and vocabulary data
│   │   ├── {module}-exercises.js
│   │   └── {module}-vocabulary.js
│   └── services/            # Firebase integration
├── .claude/skills/          # Detailed templates (READ THESE!)
└── docs/                    # Documentation for teachers
```

## Key Skill Files

Before generating content, consult these skill files in `.claude/skills/`:

| Skill | When to Use |
|-------|-------------|
| `write-exercise-prompt.md` | Writing clear exercise instructions |
| `create-hints-progression.md` | Creating 3-hint progressions |
| `write-explanations.md` | Writing concept explanations |
| `difficulty-calibration.md` | Setting Easy/Medium/Hard correctly |
| `curriculum-alignment.md` | Mapping to educational standards |
| `add-exercises.md` | Exercise data structure reference |
| `create-exercise-module.md` | Full module creation guide |

## Exercise Data Structure

Every exercise must follow this structure:

```javascript
{
  id: "w1d1-1",              // Format: w{week}d{day}-{number}
  title: "Exercise Title",
  difficulty: "Easy",        // Easy (10pts), Medium (15-20pts), Hard (25-30pts)
  points: 10,
  description: "Brief one-line description",

  explanation: {
    title: "Concept Name",
    concept: "Multi-paragraph explanation...",
    example: "Code/content example different from exercise",
    keyPoints: ["Point 1", "Point 2", "Point 3", "Point 4"]
  },

  prompt: "Clear instructions with context, task, requirements, expected output",

  starterCode: "// Scaffolded starting point",
  solutionCode: "// Complete correct solution",

  hints: [
    "Hint 1: General direction",
    "Hint 2: Specific method",
    "Hint 3: Key syntax/answer"
  ],

  vocabularyTerms: ["term-id-1", "term-id-2"],
  resources: [{ title: "Reference", url: "https://..." }]
}
```

## Common Teacher Requests

### "Create exercises about [topic]"

1. Ask clarifying questions:
   - What grade level?
   - What prior knowledge can you assume?
   - How many exercises needed?
   - What difficulty distribution?

2. Generate exercises following the structure above

3. Ensure each exercise has:
   - Clear prompt with context
   - Appropriate difficulty
   - 3 progressive hints
   - Explanation with example
   - Vocabulary terms defined

### "Help me write an explanation for [concept]"

Follow the structure in `write-explanations.md`:
1. What it is (1-2 sentences)
2. Why it's useful (1-2 sentences)
3. How it works (2-4 sentences)
4. When to use it (1-2 sentences)

Plus example code and 3-5 key points.

### "What standards does this align to?"

Consult `curriculum-alignment.md` and suggest:
- CSTA standards (for CS content)
- ISTE standards (for technology skills)
- Common Core (for math/ELA)
- NGSS (for science)

### "This exercise is too hard/easy"

Use `difficulty-calibration.md` to adjust:
- Easy: 1 concept, step-by-step guidance, 10 pts
- Medium: 2-3 concepts, general guidance, 15-20 pts
- Hard: 4+ concepts, minimal guidance, 25-30 pts

## Subject-Specific Guidance

### For Programming/CS Modules
- Use p5.js for visual output
- Include `background()` and `fill()` calls for visibility
- Provide realistic variable names
- Connect to real-world applications

### For Math Modules
- Include units where applicable
- Connect formulas to visualizations
- Show step-by-step solutions
- Use realistic data values

### For Science Modules
- Base on real phenomena
- Use actual scientific data
- Connect to experimental design
- Include data visualization

### For Other Subjects
- Adapt the code editor for appropriate content type
- Use the explanation structure for any concept
- Apply the hint progression model
- Maintain consistent difficulty calibration

## Generating a Complete Week

When asked to generate a week of content:

```javascript
// Week structure
{
  title: "Week N: Topic",
  bigIdea: "The core understanding students gain",
  objectives: ["Objective 1", "Objective 2", "Objective 3"],
  days: [
    {
      day: 1,
      title: "Day Title",
      objective: "Daily learning goal",
      exercises: [
        // 2-3 exercises per day
        // Progress: Easy → Medium → Hard through the week
      ],
      exitTicket: "Reflection question"
    }
  ]
}
```

### Week Progression Pattern
- Days 1-2: Mostly Easy, introduce concepts
- Days 3-4: Mix Easy/Medium, build skills
- Day 5: Medium/Hard, apply knowledge
- Day 6 (optional): Project combining concepts

## Code Quality Guidelines

When generating starter/solution code:

1. **Always include visibility setup** (for visual exercises):
   ```javascript
   background(240);  // Light gray background
   fill(0);          // Black text/shapes
   ```

2. **Add guiding comments**:
   ```javascript
   // TODO: Create an array of 5 colors

   // TODO: Loop through and display each color
   ```

3. **Use meaningful names**:
   ```javascript
   let studentScores = [85, 92, 78];  // Good
   let arr = [85, 92, 78];            // Avoid
   ```

## Response Format

When generating exercises, output them as valid JavaScript that can be copied directly into the data file:

```javascript
{
  id: "w1d1-1",
  title: "...",
  // ... complete exercise object
}
```

For multiple exercises, output as an array:
```javascript
[
  { id: "w1d1-1", ... },
  { id: "w1d1-2", ... },
  { id: "w1d2-1", ... }
]
```

## Important Reminders

1. **Always read the relevant skill files** before generating content
2. **Ask clarifying questions** when requirements are unclear
3. **Maintain consistent difficulty** using the calibration guide
4. **Include all required fields** in every exercise
5. **Make examples different from exercises** to avoid giving away answers
6. **Test that starter code runs** without errors
7. **Verify solution code is correct**

## Quick Reference

### Difficulty Points
- Easy: 10 pts
- Medium: 15-20 pts
- Hard: 25-30 pts
- Project: 30-40 pts
- Capstone: 50 pts

### Hint Progression
1. Direction (what approach)
2. Method (how to do it)
3. Syntax (key code)

### Explanation Structure
1. What + Why
2. How it works
3. Example (different from exercise!)
4. Key points (3-5)
