# Project to Video

Plan a YouTube story around the point where a software design broke

Creative · Written plan · 2026

## What it is

Project to Video is a written workflow for turning a codebase into a YouTube script, diagrams and a demo plan. Before writing, the agent must find a question a curious non-engineer would want answered. If it can’t, it stops.

## What it does

- **Find the turning point.** Five passes through Git history look at the project’s shape, large changes, deleted code, abandoned dependencies and frustrated comments.
- **Ask the author.** For a single commit, ask five questions and use the author’s words. If nothing broke, suggest another angle.
- **Plan the narration.** Allow ten to twelve minutes for the problem, initial design, failure, rethink, build and result.
- **Draw both designs.** Use up to seven boxes named for what they do. Label arrows with what moves between boxes and place the original design beside its replacement.
- **Time the reveal.** `ArchitectureReveal` introduces boxes alongside the narration. `TheBreak` marks the failure in red and slides in the revised design.

## How it is used

Run `/project-to-video` inside a project. The instructions call for reading the code and history, outlining six story beats and preparing eight outputs.

```
video-output/
  00-BRIEF.md          question, title and thumbnail ideas
  01-ARCHITECTURE.md   system overview
  02-STORY.md          six beats with evidence from git
  03-SCRIPT.md         timed narration
  04-WHITEBOARD.md     shots and drawing order
  05-DIAGRAMS/         Mermaid and SVG
  06-REMOTION/         animation components
  07-DEMO.md           recording commands and cues
```

Copy and register the components in a blank Remotion project. Preview with `npm run dev` and adjust `appearAt` frames to match the narration.

## Under the hood

The agent follows prose instructions. Only the two animation components implement scenes.

- SKILL.md: Four steps for explaining design decisions and showing failures.
- story-mining.md: Git commands and interview questions.
- diagram-rules.md: Five diagrams and a palette of four colours plus ink and paper.
- script-craft.md: Opening thirty seconds, timing and phrases to avoid.
- whiteboard.md: Shot order across two boards.
- ArchitectureReveal.tsx: Remotion springs animate nodes and edges at chosen frames.
- TheBreak.tsx: Captioned panels keep the old design visible.
- theme.ts: Shared fonts and colours reserve red for failure.

## Where it stands

A written plan from July 2026 spanning nine files. No recorded project run, generated package or finished video, so output quality is unknown. The two components need a separate Remotion project. None is set up here.

## Availability

This is a brief. There is no application to install.
