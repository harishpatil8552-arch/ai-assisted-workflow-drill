# AI development notes

## Prompts used

The first entry below reproduces the assignment prompt in this chat; the implementation and review entries are faithful summaries of the working prompts used to carry it out, not verbatim follow-up messages.

1. **Assignment prompt**

> Build a similar React application independently using AI as a development assistant. The submission should include the completed application, the prompts used during development, a short explanation of how AI assisted throughout the implementation, and examples of manual improvements, corrections, or refactoring performed after reviewing AI-generated code. Any technology is acceptable; React is suggested. Complete the task and push the code to the supplied GitHub account.

2. **Implementation brief** — “Create an original, self-contained React and TypeScript productivity app with task and project views, local persistence, a focus timer, responsive styling, and documentation of the AI-assisted process. Do not copy or claim to reproduce screens or source code from the linked session.”

3. **Review brief** — “Check the generated app against the assignment: validate the React setup, type-check and build it, exercise task creation/completion, navigation, persistence, modal dismissal, and the focus timer, then correct any problems found.”

## How AI assisted

AI was used as a development assistant to scaffold the frontend, shape the task and project data model, implement the interactive React views, write responsive styling, and prepare the run instructions and submission notes. The implementation was then checked against the actual scaffold, TypeScript compiler, production build, and browser behavior rather than treating generated code as finished.

Orbit is a client-side planning demo; it does not call an AI model or require a service key. The AI assistance described here is the development process, not a feature represented as part of the app.

## Review-led manual corrections

- The initial scaffold command produced Vite's vanilla TypeScript starter instead of a React template. That mismatch was caught by checking the generated files and dependencies; React, React DOM, their type packages, and the React entry point were added before building the app.
- The starter page's generic title and metadata were replaced with Orbit-specific page metadata, and the starter counter entry point was replaced with the app's React root.
- Task state was kept typed and browser-local, with validation and a visible console warning when saved task data is malformed, instead of assuming stored JSON is always usable.
- The task list has an explicit empty state, task creation validates a non-empty title, and the modal supports Escape and backdrop dismissal. Responsive breakpoints, visible keyboard focus, and reduced-motion handling were added during review so the desktop layout is not the only usable one.

## Limitations

The example tasks and a few overview metrics are sample presentation data. Task edits persist in local storage on this device only; there is no sign-in, synchronization, notifications service, or real focus-time analytics.
