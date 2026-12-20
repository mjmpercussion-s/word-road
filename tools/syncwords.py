# Copies words.csv, verbs.csv and questions.csv into index.html's built-in backup lists
# (WORDS_BACKUP, VERBS_BACKUP, QS_BACKUP). Run from the repo folder after editing any of them:
#   python3 tools/syncwords.py
# (The game always tries the .csv files first; these backups are only used if a file can't load.)
import re, sys
html = open('index.html', encoding='utf-8').read()
for fname, var in [('words.csv', 'WORDS_BACKUP'), ('verbs.csv', 'VERBS_BACKUP'), ('questions.csv', 'QS_BACKUP')]:
    csv = open(fname, encoding='utf-8').read()
    if '`' in csv or '${' in csv or '\\' in csv:
        sys.exit(fname + ' contains a ` or ${ or \\ character, which would break the game. Remove it first.')
    html, n = re.subn(r'const ' + var + r' = `.*?`;', lambda m: 'const ' + var + ' = `' + csv + '`;', html, count=1, flags=re.S)
    if n != 1: sys.exit('Could not find ' + var + ' in index.html')
    print(fname, '->', var + ':', csv.count('\n') - 1, 'rows')
open('index.html', 'w', encoding='utf-8').write(html)
