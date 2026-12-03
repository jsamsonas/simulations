# Day in the Life Simulation

A personal-finance simulation: students roll for a career and a city, research a salary, build a monthly budget of needs and wants, then reflect. Students turn in their work by pasting a summary into a Canvas assignment.

- `index.html`: the whole simulation, at `sams-history.web.app/day-in-the-life/`

## How it works

- **No sign-in.** Students type their first name, last name and class period once. Work saves automatically in the browser, so students should use the same Chromebook each time.
- **Turning it in.** When a student finishes the Reflection, the last screen shows a summary with a **Copy summary** button. They paste it into a Canvas text-entry assignment. The summary includes their name and period, career and salary sources, city, the full monthly budget with percentages, which budget rules they met, math checks right on the first try, every dice roll, the reality checks they explained, and their reflection answers.
- **Dice rolls are final.** Reloading the page doesn't re-roll, and every roll is listed in the summary. The only way to get a new roll is through the teacher tools. A student who erased the browser's saved data could start over, but they'd lose all their work and would have to redo every step.

## Teacher tools

The **Teacher tools** link at the bottom of the left-hand step list opens a panel on the student's device. It asks for the teacher code. Only a fingerprint of the code is in the page, so students can't read it from the page source. The tools can:

- give an extra dice roll (for example, another roommate roll after choosing an expensive city)
- set a budget line to $0 (for example, a student living at home pays no rent). The line counts as $0 and its step passes without its math checks. If the budget was already balanced, the student balances it again. **Undo** puts the line back, and the student fills in that step again.
- approve a student's salary research
- send the student back to one step
- clear a dice roll so the student rolls again
- erase everything on that device and start over

Every change except "start over" is listed at the bottom of the student's summary, under "Changes made by the teacher".

To change the teacher code, ask Claude for a new code and fingerprint, and replace `TEACHER_CODE_SHA256` in `index.html`.

## Grading

The old gradebook gave 25 points each for Round 1, Round 2, Round 3 and the Reflection. "Steps completed: 23 of 23" at the top of the summary shows how far a student got.
