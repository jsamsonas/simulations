# Rebuilding questions.js

1. Put the Blooket exports (.xlsx with the "Blooket Import" and "Teacher Reference" sheets) in a folder and list them in `FILES` in `load_blooket.py` (unit number, a letter for the file, and the file name). Set `SRC` to that folder.
   Sets that only exist in Blooket (no .xlsx) go in `sets/` as text: a `#1 Question` line, then one line per answer starting with `* ` (correct) or `- ` (wrong). List them in `TEXT` in `load_blooket.py`.
2. `python load_blooket.py bank_raw.json`
3. Add a line to `refs.txt` for every new question id (for example `7B01-04 4 The Treaty of Ghent (Dec. 1814)`): section number, then the heading from the Unit Student Notes.
4. `python build_data.py ../questions.js` prints the question count per unit, any question without a notes reference, and any section that still has no questions.
