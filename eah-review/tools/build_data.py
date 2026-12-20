# Build eah-review/questions.js from the Blooket sets (bank_raw.json) and the notes references (refs.txt).
import json, re, sys, collections
raw = json.load(open('bank_raw.json'))
SECTIONS = {
 1: ["Why Study History?", "How Do We Do History?", "The Americas in the 1400s-1600s", "Europe During the Age of Exploration", "Why Europeans Began to Explore", "The Rise of the Spanish Empire", "The Decline of the Spanish Empire"],
 2: ["The Columbian Exchange", "French Colonies", "English Colonies", "Specific English Colonies", "Swedish and Dutch Colonies"],
 3: ["Colonial Society", "Labor in the English Colonies", "The First Great Awakening", "The Enlightenment", "Colonies and the British Empire"],
 4: ["The French and Indian War", "Trouble on the Frontier and War Debt", "Causes of the American Revolution", "The Beginning of the War and Independence", "The Revolutionary War", "The Significance of the Revolutionary War"],
 5: ["The Articles of Confederation", "Weaknesses of the Articles", "Successes of the Confederation Government", "Shays's Rebellion and the Call for Change", "The Great Compromise", "The Three-Fifths Compromise and the Slave Trade", "Big Ideas Shaping the Constitution", "The Ratification Battle"],
 6: ["Washington's Election and Cabinet", "Precedents and the First Political Parties", "Foreign Conflict and the French Revolution", "Domestic Conflicts and Native American Troubles", "The Whiskey Rebellion and Washington's Farewell", "John Adams, the XYZ Affair, and the Alien and Sedition Acts", "The Election of 1800"],
 7: ["Thomas Jefferson's Presidency", "The Louisiana Purchase and Lewis and Clark", "The Causes of the War of 1812", "The War of 1812", "The Era of Good Feelings and Foreign Policy", "Slavery and the Missouri Compromise"],
 8: ["Changes in Politics", "The Bank War and the Nullification Crisis", "The Second Great Awakening and Social Reform", "Indian Removal and King Cotton", "The Market Revolution and Technology"],
 9: ["Manifest Destiny", "The Texas Revolution", "The Politics of Expansion and the Election of 1844", "The Mexican-American War", "The Aftermath and the Mexican Cession", "The California Gold Rush", "The Road to Civil War", "Violence in the Capitol and a New Political Party", "The Dred Scott Decision", "John Brown's Raid on Harpers Ferry", "The Election of 1860 and Secession"],
 10: ["Secession and the Outbreak of War", "Mobilization and the Balance of Power", "Technology, Tactics, and the Lethality of War", "Slavery and the Transformation of War Aims", "The Home Fronts, Politics, and Society", "The Psychology and Medicine of War", "Turning Points: Antietam and 1863", "Total War, the Election of 1864, and the End", "The Cost and the Creation of Modern America"],
}
refs = {}
for line in open('refs.txt'):
    line = line.strip()
    if not line or line.startswith('#'): continue
    m = re.match(r'(\d+[A-Z])(\d\d)(?:-(\d\d))?\s+(?:(\d+):)?(\d+)\s+(.+)$', line)
    assert m, line
    pre, a, b, unit, sec, head = m.groups()
    for n in range(int(a), int(b or a) + 1):
        key = f'{pre}{n:02d}'; assert key not in refs, key
        refs[key] = (int(unit) if unit else None, int(sec), head)
norm = lambda s: re.sub(r'[^a-z0-9]+', ' ', s.lower()).strip()
by_text = {norm(x['q']): x for x in raw if not x['id'].startswith('0R')}
units = {u: [] for u in range(1, 11)}
problems, moved, dupes = [], [], 0
for x in raw:
    if x['id'].startswith('0R'):
        twin = by_text.get(norm(x['q']))
        if twin and twin['a'][twin['c']] == x['a'][x['c']]: dupes += 1; continue
        if x['id'] not in refs:
            problems.append('review question with no reference and no twin: ' + x['id']); continue
        unit, sec, head = refs[x['id']]
    else:
        if x['id'] not in refs: problems.append('no reference: ' + x['id']); continue
        _, sec, head = refs[x['id']]; unit = x['unit']
        if x['sec'] and x['sec'] != sec: moved.append(f"{x['id']}: Blooket section {x['sec']} -> notes section {sec}")
    assert 1 <= sec <= len(SECTIONS[unit]), (x['id'], unit, sec)
    units[unit].append(dict(q=x['q'], a=x['a'], c=x['c'], s=sec, h=head, id=x['id']))
seen = collections.Counter(norm(q['q']) for u in units.values() for q in u)
rep = [k for k, n in seen.items() if n > 1]
if rep: problems.append(f'{len(rep)} question stems appear twice: ' + ' | '.join(rep[:5]))
extra = set(refs) - {x['id'] for x in raw}
if extra: problems.append('references with no question: ' + ', '.join(sorted(extra)))
data = [dict(n=u, sections=SECTIONS[u], qs=units[u]) for u in range(1, 11)]
js = ("// Question bank for the EAH Review game: Mr. Sam's Blooket sets, each question tagged with\n"
      "// the section (s) and heading (h) of the Unit Student Notes where the answer is. a[c] is the correct answer.\n"
      "window.EAH_UNITS = " + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ";\n")
open(sys.argv[1], 'w', encoding='utf-8').write(js)
print('questions per unit:', {u: len(units[u]) for u in units}, '| total', sum(len(v) for v in units.values()), '| review duplicates skipped', dupes)
print('section changes:', moved)
print('PROBLEMS:', problems or 'none')
cov = {u: sorted({q['s'] for q in units[u]}) for u in units}
print('sections covered:', {u: f"{len(cov[u])}/{len(SECTIONS[u])} missing {[s for s in range(1, len(SECTIONS[u]) + 1) if s not in cov[u]]}" for u in units})
print('answer counts:', collections.Counter(len(x['a']) for x in raw))
