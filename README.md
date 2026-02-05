# Teacher Module Template

Create interactive educational exercise modules for any subject. This template provides the structure and tools to build web-based learning experiences with code editors, progress tracking, and AI-assisted content creation.

## Features

- **Week-based curriculum structure** - Organize content into weeks, days, and exercises
- **Interactive code editor** - p5.js canvas or iframe-based code execution
- **Progress tracking** - Firebase integration or localStorage demo mode
- **Hint system** - Progressive hint disclosure to guide students
- **Vocabulary popups** - Clickable terms with definitions
- **Difficulty levels** - Easy, Medium, Hard with point values
- **Standards alignment** - Map to CSTA, ISTE, Common Core, NGSS

## Quick Start

```bash
# Clone the template
git clone https://github.com/YOUR_USERNAME/teacher-module-template.git
cd teacher-module-template

# Install dependencies
npm install

# Create your first module
npm run create-module "Your Subject Name"

# Start development server
npm run dev
```

## Using Claude for Content Creation

This template includes a `.claude/CLAUDE.md` file that helps Claude understand how to assist you.

### Example prompts:

```
"Create 5 easy exercises about photosynthesis for 7th grade"

"Write an explanation for the water cycle suitable for middle school"

"Generate a week of exercises covering basic algebra"

"What NGSS standards does this biology exercise address?"
```

## Documentation

- [Getting Started](./docs/GETTING_STARTED.md) - Setup and first steps
- [Content Guide](./docs/CONTENT_GUIDE.md) - How to write effective exercises
- [Deployment](./docs/DEPLOYMENT.md) - Deploy to Firebase, Vercel, or GitHub Pages

## Skill Files

The `.claude/skills/` directory contains detailed templates for:

| File | Purpose |
|------|---------|
| `write-exercise-prompt.md` | Writing clear exercise instructions |
| `create-hints-progression.md` | Creating progressive hint systems |
| `write-explanations.md` | Writing effective concept explanations |
| `difficulty-calibration.md` | Calibrating Easy/Medium/Hard |
| `curriculum-alignment.md` | Mapping to educational standards |
| `add-exercises.md` | Exercise data structure reference |
| `create-exercise-module.md` | Creating new modules |
| `exercise-detail-component.md` | Component templates |
| `firebase-progress-tracking.md` | Progress tracking patterns |

## Project Structure

```
teacher-module-template/
├── .claude/
│   ├── CLAUDE.md              # AI assistant instructions
│   └── skills/                # Content creation templates
├── src/
│   ├── components/
│   │   └── _template/         # Component templates
│   ├── data/
│   │   ├── _template-exercises.js
│   │   └── _template-vocabulary.js
│   └── services/
│       └── firebaseService.js
├── docs/
│   ├── GETTING_STARTED.md
│   ├── CONTENT_GUIDE.md
│   └── DEPLOYMENT.md
├── scripts/
│   └── create-module.js       # Module scaffolding
└── package.json
```

## Exercise Structure

```javascript
{
  id: "w1d1-1",
  title: "Exercise Title",
  difficulty: "Easy",
  points: 10,
  description: "Brief description",

  explanation: {
    title: "Concept Name",
    concept: "Detailed explanation...",
    example: "Example code...",
    keyPoints: ["Point 1", "Point 2"]
  },

  prompt: "What students should do...",
  starterCode: "// Starting code",
  solutionCode: "// Solution",
  hints: ["Hint 1", "Hint 2", "Hint 3"],
  vocabularyTerms: ["term-id"],
  resources: [{ title: "...", url: "..." }]
}
```

## Deployment Options

- **Firebase Hosting** - Free, includes Firestore for progress tracking
- **Vercel** - Easy deployment with automatic builds
- **GitHub Pages** - Free hosting from your repository

See [DEPLOYMENT.md](./docs/DEPLOYMENT.md) for detailed instructions.

## Based On

This template is based on the [Cyber Range Platform](https://github.com/dscherm/Scherm/tree/main/cyber-range-platform), an educational platform for teaching cybersecurity and programming concepts.

## License

MIT License - Feel free to use and modify for your educational projects.
