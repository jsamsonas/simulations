# Government Final Review (study mode)

A Blooket-style study game for the U.S. Government final: 8 question sets (381 questions) plus an "all sets mixed" option.

- Progress meter: answered, correct, wrong, score %, and questions mastered.
- A cheer every 10 correct answers.
- Optional explanations when a question is missed (toggle on the start screen).
- Missed questions come back later in the set; a set is done when every question has been answered correctly once.
- Leaderboard: every finished session is saved as its own document in the Firestore collection `govFinal`, so students can play as many times as they like. "Most correct" totals correct answers across all sessions; "Best accuracy" is the best single session of 20+ questions. Away from the Firebase site the board falls back to this device only.

`questions.js` is generated from the question bank; edit questions there (each has `q`, `a` with the right answer at index `c`, and an explanation `e`).
