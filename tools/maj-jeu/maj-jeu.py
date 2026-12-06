#!/usr/bin/env python3
"""Mise à jour du site après une mise à jour du jeu YURO.

Usage : python3 tools/maj-jeu/maj-jeu.py <yuro-jeu-AAAAMMJJ-HHMM.txt> [--site apercu-364]

Le fichier vient de tools/maj-jeu/releve-jeu.js (exécuté dans l'onglet du jeu). L'outil :
 1. range les nouveaux scripts du jeu dans <site>/yuro3/ et écrit la liste unique <site>/yuro-live.json (scripts + styles) ;
 2. régénère le moteur des simulateurs (engine3.js) et l'écran de combat (frame3.js) ;
 3. régénère les stats des cartes (cards3.js : PV, ATQ, vitesse, critique, rôle, types) et liste les nerfs / buffs ;
 4. compare les gardiens du Château du jeu avec Kakashi (site et Edge Function) ;
 5. liste les sons / effets du jeu absents du site ;
 6. lance les contrôles du moteur (Abysse, duels ranked) ancienne version contre nouvelle ;
 7. écrit le rapport tools/maj-jeu/RAPPORT.md.
Il reste ensuite à ouvrir <site>/test-moteur.html (contrôle des 56 compétences dans l'écran de combat), monter la version
de l'aperçu, puis publier sur « go publie » de Nicolas.
"""
import sys, os, re, json, hashlib, shutil, subprocess, datetime

HERE = os.path.dirname(os.path.abspath(__file__)); TOOLS = os.path.dirname(HERE); REPO = os.path.dirname(TOOLS)
args = sys.argv[1:]
if not args: print(__doc__); sys.exit(1)
bundle = args[0]; site = os.path.join(REPO, args[args.index('--site') + 1] if '--site' in args else 'apercu-364')
R = []  # lignes du rapport
def say(s=''): print(s); R.append(s)
def node(*a, timeout=600):
    r = subprocess.run(['node', *a], cwd=HERE, capture_output=True, text=True, timeout=timeout)
    out = [l for l in r.stdout.strip().split('\n') if l.startswith('{')]
    if not out: raise RuntimeError((r.stderr or r.stdout)[-600:])
    return json.loads(out[-1])

# 1. Fichiers du jeu
txt = open(bundle, encoding='utf-8').read()
parts = re.split(r'/\*@@FILE (\S+) @@\*/\n', txt)
files = {parts[i]: parts[i + 1] for i in range(1, len(parts), 2)}
man = json.loads(files.pop('MANIFEST.json').strip())
js, css = man['js'], man['css']
for f in js:
    if f not in files: sys.exit('Script manquant dans le fichier : ' + f)
old_man = json.load(open(os.path.join(site, 'yuro-live.json')))
say(f"# Mise à jour du jeu — {datetime.datetime.now():%d/%m/%Y %H:%M}")
say(f"Relevé du jeu : {man.get('at','?')} · {len(js)} scripts, {len(css)} styles")
nj = [f for f in js if f not in old_man['js']]; nc = [f for f in css if f not in old_man['css']]
say(f"Scripts changés : {len(nj)} / {len(js)} · styles changés : {len(nc)} / {len(css)}")
if not nj and not nc: say('Aucun changement : le site est déjà sur cette version.'); open(os.path.join(HERE, 'RAPPORT.md'), 'w').write('\n'.join(R) + '\n'); sys.exit(0)

# Copie de l'ancienne version (pour les comparaisons)
old = '/tmp/maj-jeu-ancien'; shutil.rmtree(old, ignore_errors=True); os.makedirs(old)
for f in ['engine3.js', 'abyss-worker.js', 'kakashi.js', 'cards3.js']: shutil.copy(os.path.join(site, f), old)
os.symlink(os.path.join(site, 'yuro3'), os.path.join(old, 'yuro3'))

for f in js:
    body = files[f][:-1] if files[f].endswith('\n') else files[f]   # le séparateur ajoute un saut de ligne
    p = os.path.join(site, 'yuro3', f)
    if not os.path.exists(p): open(p, 'w', encoding='utf-8').write(body)
v = hashlib.sha1(' '.join(js + css).encode()).hexdigest()[:10]
json.dump({'at': man.get('at'), 'v': v, 'js': js, 'css': css, 'note': old_man.get('note', '')}, open(os.path.join(site, 'yuro-live.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(site, 'yuro3', 'FILES.txt'), 'w').write('\n'.join(js) + '\n')
bf = os.path.join(site, 'battle-frame3.html'); t = open(bf).read()
open(bf, 'w').write(re.sub(r'var FILES=\[[^\]]*\]', 'var FILES=' + json.dumps(js), t, count=1))
say(f"Version du site : {old_man.get('v')} → {v} (yuro-live.json, yuro3/, écran de combat)")

# 2. Moteur et écran de combat
env = dict(os.environ, SITE=site)
for b in ['build-engine3.py', 'build-frame3.py']: subprocess.run(['python3', os.path.join(TOOLS, b)], env=env, check=True, capture_output=True)
say('Moteur (engine3.js) et écran de combat (frame3.js) régénérés.')

# 3. Stats des cartes
say('\n## Cartes (cards3.js)')
try:
    c = node('gen-cards3.js', site, '--write'); d = c['diff']
    if not c['changed']: say('Aucun changement de stats, rôle ou type.')
    for k, lab in [('nouvelles', 'Nouvelles cartes'), ('retirees', 'Cartes retirées'), ('stats', 'Stats modifiées (nerf / buff)'), ('roles', 'Rôles modifiés'), ('types', 'Types modifiés')]:
        if d[k]: say(f"- **{lab}** : " + ' ; '.join(d[k]))
    if d['stats'] or d['nouvelles']: say('- Kakashi : mettre à jour content « cards » avec ces valeurs (id, PV, ATQ) : `' + c['kakashiValues'][:300] + '…`')
except Exception as e: say('ERREUR stats : ' + str(e)[:300])
try:
    t = node('gen-tech3.js', site, '--write'); dt = t['diff']
    if dt['nouvelles']: say('- **Techniques ajoutées** : ' + ' ; '.join(dt['nouvelles']))
    if dt['changees']: say('- **Techniques modifiées** (texte du jeu) : ' + ' ; '.join(dt['changees']) + ' → refaire les études Abysse (tools/abysse) et la meilleure équipe ranked si besoin')
except Exception as e: say('ERREUR techniques : ' + str(e)[:300])

# 4. Château
say('\n## Château (gardiens)')
try:
    ch = node('check-chateau.js', site, os.path.join(REPO, 'functions', 'kakashi-ai', 'index.ts'))
    say('Site (kakashi.js) : ' + ('identique au jeu.' if not ch['site'] else 'ÉCARTS → ' + ' ; '.join(ch['site'])))
    say('Kakashi (Edge Function) : ' + ('identique au jeu.' if not ch['edge'] else 'ÉCARTS → ' + ' ; '.join(ch['edge']) + '\n  Nouvelle ligne : ' + ch['ligne']))
except Exception as e: say('ERREUR château : ' + str(e)[:300])

# 5. Sons et effets du jeu absents du site (chargés depuis le site, pas depuis yurocollection.fr)
say('\n## Fichiers du jeu (sons, effets)')
LOCAL = re.compile(r'^assets/(pk|vfx|ui-fx|ga|abyss|afo-lev|garou-cos|higuruma)/|\.(mp3|ogg|wav|m4a|mp4|webm|json|atlas)$')
refs = set()
for f in js: refs |= set(re.findall(r'assets/[A-Za-z0-9_\-/.]+\.[a-z0-9]{2,5}', files[f]))
miss = sorted(r for r in refs if LOCAL.search(r) and not os.path.exists(os.path.join(site, r)))
say(f"{len(refs)} fichiers cités par le jeu ; à copier sur le site : {len(miss)}" + ('' if not miss else ' → ' + ', '.join(miss[:40])))

# 6. Contrôles du moteur
say('\n## Contrôles du moteur (ancienne version → nouvelle)')
try:
    t = node('test-moteur.js', old, site, timeout=900)
    a, dd = t.get('abysse', {}), t.get('duels', {})
    say(f"- Abysse (Hashirama / Rimuru / Lelouch, 40 combats) : {a.get('ancien',{}).get('abysse')} → {a.get('nouveau',{}).get('abysse')} ; erreurs {a.get('nouveau',{}).get('erreurs')}")
    say(f"- Duels ranked (60 duels, IA du jeu des deux côtés) : équipe 1 gagne {dd.get('ancien',{}).get('victoiresEquipe1')} → {dd.get('nouveau',{}).get('victoiresEquipe1')} ; {dd.get('nouveau',{}).get('coupsMoyens')} coups en moyenne ; erreurs {dd.get('nouveau',{}).get('erreurs')}")
    bad = (a.get('nouveau', {}).get('erreurs') or 0) + (dd.get('nouveau', {}).get('erreurs') or 0)
    say('Résultat : ' + ('OK' if not bad else 'ÉCHEC — ne pas publier, à corriger'))
except Exception as e: say('ERREUR contrôles : ' + str(e)[:300])

say('\n## À faire ensuite')
say('1. Ouvrir ' + os.path.basename(site) + '/test-moteur.html dans le navigateur : 56 compétences dans l’écran de combat (cinématique, aucune erreur).')
say('2. Monter la version de l’aperçu (index.html + version.txt), pousser, vérifier, puis rapport à Nicolas.')
say('3. Publication en ligne seulement sur « go publie ».')
open(os.path.join(HERE, 'RAPPORT.md'), 'w').write('\n'.join(R) + '\n')
