# Project to Video

A reusable workflow for project films

Creative · Written plan · 2026

## What it is

Project to Video is a written workflow for turning a codebase into the plan for a YouTube video about how it was built. It is an agent skill: a set of instructions a coding agent follows inside a project folder to produce a video package, covering the question the video answers, the story, a narration script, a whiteboard shot plan, diagrams and a demo script.

What is on file is the workflow itself: the skill file, four reference notes and two Remotion components. No generated package is in the folder.

## What it does

- **Starts from a question, or stops.** Before writing anything the agent must state, in one sentence, a question a curious non-engineer would want answered. If it cannot, it is told to stop and say the project may not be a video yet.
- **Mines the story from git.** Five passes over the history: the shape of the project's life, commits that moved a lot of code, files added and later deleted, dependencies added then removed, and frustrated comments in the code. The aim is the one point where the first design failed and was rebuilt.
- **Will not invent a failure.** If the history is a single commit, the instructions are to interview the author with five set questions and use his words. If there was no real failure, the agent is to say so and suggest a different angle.
- **Six story beats.** The itch, the naive architecture, the break, the rethink, the build and the result. The script note gives each a rough time slot in a video of ten to twelve minutes.
- **Diagrams a non-engineer can follow.** At most seven boxes, each named by what it does for a person and not by its class name, every arrow labelled with what moves along it, and the first, wrong design drawn beside the final one.
- **A fixed output folder.** Eight numbered parts: brief, architecture, story, script, whiteboard plan, Mermaid diagrams, Remotion scenes and a demo script with the exact commands to screen-record.
- **Two animation components.** `ArchitectureReveal` builds a diagram one box at a time on the frames you set, so it grows with the narration. `TheBreak` shows the first design, marks the part that broke in red, then slides the redesign in beside it.

## How it is used

The skill file's description tells an agent to use it when asked to turn a repository into a video, or when `/project-to-video` is run in a project directory. The agent reads the code, then the history, writes the six beats and creates the package:

```
video-output/
  00-BRIEF.md          the question, the hook, title and thumbnail options
  01-ARCHITECTURE.md   what the system is
  02-STORY.md          the six beats, with the failure evidenced from git
  03-SCRIPT.md         narration, timed and sectioned
  04-WHITEBOARD.md     shot by shot: what to draw, in what order, what to say
  05-DIAGRAMS/         Mermaid sources and rendered SVG
  06-REMOTION/         renderable animated components
  07-DEMO.md           commands to screen-record, and what to point at
```

The two components are copied into a blank Remotion project, registered, and previewed with `npm run dev` while the `appearAt` frames are tuned to the narration.

## Under the hood

There is no program here beyond the two components. The workflow is prose that an agent executes, with the git commands for each mining pass written out in the story note.

- SKILL.md: the method in four steps, the output structure and the hard rules: explain decisions, not code; show the failure; no hype words
- story-mining.md: the five git passes with their commands, and the interview questions for a repository with no useful history
- diagram-rules.md: the seven-box limit, naming and arrow rules, the five diagrams to generate and a fixed palette of four meaning-bearing colours plus ink and paper
- script-craft.md: the first thirty seconds, the time slot for each beat and a list of banned phrases
- whiteboard.md: how to plan a hand-drawn sequence as shots, including the two-board move from the wrong design to the right one
- ArchitectureReveal.tsx: nodes and edges with an `appearAt` frame and a tone (works, broke, unsure, flow), animated with Remotion springs
- TheBreak.tsx: two panels of boxes with a caption each; the old design stays on screen while the new one enters
- theme.ts: the shared colours and fonts; red is reserved for the thing that broke

## Where it stands

A written plan from July 2026: nine files, with no generated video package and no video made with it on file. Nothing on file shows it being run on a project, so nothing here says how good its output is.

The components are written to be copied into a separate Remotion project; no Remotion project is set up in the folder.

## Availability

This is a brief. There is no application to install.
