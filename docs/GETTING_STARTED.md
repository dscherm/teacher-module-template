# Getting Started

This template helps you create interactive educational exercise modules for any subject.

## Quick Start

### 1. Fork This Repository

Click "Fork" on GitHub to create your own copy.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/teacher-module-template.git
cd teacher-module-template
npm install
```

### 3. Create Your First Module

```bash
npm run create-module "Your Subject Name"
```

This creates the basic structure for your module in `src/components/your-subject-name/`.

### 4. Start the Development Server

```bash
npm run dev
```

Open http://localhost:5173 to see your app.

### 5. Add Your Content

Edit the files in `src/data/your-subject-name-exercises.js` to add your exercises.

## Project Structure

```
teacher-module-template/
├── .claude/
│   ├── CLAUDE.md          # Instructions for Claude AI assistant
│   └── skills/            # Skill templates for content creation
├── src/
│   ├── components/
│   │   └── _template/     # Template components to copy
│   ├── data/
│   │   └── _template-exercises.js  # Exercise data template
│   └── services/
│       └── firebaseService.js      # Progress tracking
├── docs/
│   ├── GETTING_STARTED.md # This file
│   ├── CONTENT_GUIDE.md   # How to write good exercises
│   └── DEPLOYMENT.md      # How to deploy your module
└── scripts/
    └── create-module.js   # Module scaffolding script
```

## Using Claude to Help Create Content

This template includes a CLAUDE.md file that helps Claude understand how to assist you.

### Ask Claude to:

1. **Generate exercises** for your subject
   - "Create 5 easy exercises about [topic]"
   - "Generate a week of exercises covering [concepts]"

2. **Write explanations** for concepts
   - "Write an explanation for [concept] suitable for [grade level]"

3. **Create hints** for existing exercises
   - "Write 3 progressive hints for this exercise: [exercise prompt]"

4. **Align to standards**
   - "What CSTA/ISTE standards does this exercise address?"

## Next Steps

1. Read [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) to learn how to write effective exercises
2. Check the skill files in `.claude/skills/` for templates and examples
3. Read [DEPLOYMENT.md](./DEPLOYMENT.md) when you're ready to publish

## Need Help?

- Check the skill files in `.claude/skills/` for detailed templates
- Ask Claude for help - it understands this template structure
- Open an issue on GitHub for technical problems
