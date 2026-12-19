# EAH Review Game (study mode)

A Blooket-style study game for 8th grade Early American History, built from Mr. Sam's Blooket sets.

- Students pick their teacher, period, a unit (or the mixed review), and which sections to study.
- When a student misses a question, the game shows the correct answer and where to find it in the notes
  (Unit N Notes, Section, heading).
- The end-of-game study list groups every missed question by unit, section, and notes heading, in notes order,
  with checkboxes and a print button. "Practice my missed questions" replays just those.
- Leaderboard: every finished session is its own document in the Firestore collection `eahReview`
  (teacher, period, first name, last initial). "My class" or "All classes"; most correct or best accuracy.

`questions.js` is generated from the Blooket exports plus a reference list that tags each question with its
Student Notes 26 section and heading. Each question: `q` text, `a` answers (`a[c]` is correct), `s` section, `h` heading.
