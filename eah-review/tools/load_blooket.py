# Load every Blooket set from the project files into one JSON list.
import openpyxl, glob, json, os, re, sys
SRC = '/tmp/claude-0/s/875943197580/scratchpad/eah/src'
FILES = [  # (unit, file code, filename fragment)
 (2,'A','EAH_Unit_2_Sections_1_2_Blooket_Questions.xlsx'), (2,'B','EAH_Unit_2_Sections_3_5_Blooket_Questions.xlsx'),
 (3,'A','EAH_Unit_3_Sections_1_2_Blooket_Questions.xlsx'), (3,'B','EAH_Unit_3_Blooket_Sections_3_5_Revised.xlsx'),
 (4,'A','EAH_Unit_4_Sections_1_3_Blooket_Questions.xlsx'), (4,'B','EAH_Unit_4_Sections_4_6_Blooket_Questions.xlsx'),
 (5,'A','EAH_Unit_5_Sections_1_4_Blooket_Questions.xlsx'), (5,'B','EAH_Unit_5_Sections_5_8_Blooket_Questions.xlsx'),
 (6,'A','EAH_Unit_6_Sections_1_4_Blooket_Questions.xlsx'), (6,'B','EAH_Unit_6_Sections_5_7_Blooket_Questions.xlsx'),
 (7,'A','EAH_Unit_7_Sections_1_3_Blooket_Questions.xlsx'),
 (8,'A','EAH_Unit_8_Sections_1_2_Blooket_Questions.xlsx'), (8,'B','EAH_Unit_8_Sections_3_4_Blooket_Questions.xlsx'),
 (9,'A','EAH_Unit_9_Sections_1_4_Blooket_Questions.xlsx'), (9,'B','EAH_Unit_9_Sections_5_7_Blooket_Questions.xlsx'), (9,'C','EAH_Unit_9_Sections_8_11_Blooket_Questions.xlsx'),
 (10,'B','EAH_Unit_10_Sections_5_9_Blooket_Questions.xlsx'),
 (0,'R','EAH_Units_1_4_Review_Blooket_Questions.xlsx'),
]
def find(frag):
    hits = [f for f in glob.glob(f'{SRC}/project-file-*') if f.endswith('-' + frag.replace(' ', '_')) or f.endswith(frag.replace(' ', '_'))]
    hits = [h for h in hits if not h.endswith('_1.xlsx') or frag.endswith('_1.xlsx')]
    assert len(hits) == 1, (frag, hits); return hits[0]
out = []
for unit, code, frag in FILES:
    wb = openpyxl.load_workbook(find(frag), read_only=True)
    imp = [r for r in wb.worksheets[0].iter_rows(values_only=True) if r and isinstance(r[0], (int, float))]
    ref = {}
    if len(wb.worksheets) > 1:
        for r in wb.worksheets[1].iter_rows(values_only=True):
            if r and isinstance(r[0], (int, float)): ref[int(r[0])] = r
    for r in imp:
        n = int(r[0]); answers = [str(a).strip() for a in r[2:6] if a is not None and str(a).strip() != '']
        ci = [int(x) for x in str(r[7]).replace('.0', '').split(',')]
        assert len(ci) == 1 and 1 <= ci[0] <= len(answers), (frag, n, r)
        rr = ref.get(n)
        sec = None; srcunit = unit
        if rr:
            m = re.match(r'Sec (\d+)', str(rr[1] or ''))
            if m: sec = int(m.group(1))
            m2 = re.match(r'Unit (\d+)', str(rr[1] or ''))
            if m2: srcunit = int(m2.group(1))
        out.append(dict(id=f'{unit}{code}{n:02d}', unit=srcunit, sec=sec, q=str(r[1]).strip(), a=answers, c=ci[0]-1,
                        concept=(str(rr[2]) if rr and len(rr) > 3 and code != 'R' else '')))
TEXTDIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sets')
# Sets copied from the Blooket set pages as text (one "#n question" line, then "* right" / "- wrong" answer lines)
TEXT = [(1,'A','1A.txt'), (1,'B','1B.txt'), (7,'B','7B.txt'), (8,'C','8C.txt'), (10,'A','10A.txt')]
for unit, code, fn in TEXT:
    qs = []
    for line in open(os.path.join(TEXTDIR, fn), encoding='utf-8'):
        line = line.rstrip('\n')
        if not line.strip(): continue
        m = re.match(r'#(\d+) (.+)$', line)
        if m: qs.append(dict(n=int(m.group(1)), q=m.group(2).strip(), a=[], c=None)); continue
        assert line[:2] in ('* ', '- '), (fn, line)
        if line[0] == '*': assert qs[-1]['c'] is None, (fn, line); qs[-1]['c'] = len(qs[-1]['a'])
        qs[-1]['a'].append(line[2:].strip())
    for i, x in enumerate(qs, 1):
        assert x['n'] == i and x['c'] is not None and len(x['a']) == 4, (fn, x)
        out.append(dict(id=f'{unit}{code}{i:02d}', unit=unit, sec=None, q=x['q'], a=x['a'], c=x['c'], concept=''))
json.dump(out, open(sys.argv[1], 'w'), indent=0, ensure_ascii=False)
print(len(out), 'questions')
