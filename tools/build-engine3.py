# Génère engine3.js : adaptateur des simulateurs de la Brigade sur le moteur du jeu YURO 3.0 (dossier yuro3/).
import re,json,os
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.environ.get('SITE') or os.path.dirname(HERE)   # SITE=apercu-364 pour générer dans l'aperçu
# Ranked 3.0 : échanges à choix secrets, la carte la plus rapide joue en premier (tools/engine3-duel.js).
duel=open(os.path.join(HERE,'engine3-duel.js')).read()
assert 'function duelPolicyStep(' in duel
MAN=json.load(open(os.path.join(ROOT,'yuro-live.json')))   # liste unique de la version du jeu (scripts + styles)
files=MAN['js']
head=r'''/* Moteur de combat YURO 3.0 pour les simulateurs de la Brigade Fantôme.
   Le moteur est CELUI DU JEU (scripts du jeu du 04/12/2026 soir, dossier yuro3/, repris avec l'accord du développeur) :
   mêmes règles, stats, vitesse, critiques, types, techniques, modules et gardiens que dans le jeu.
   Dans un worker, on charge le jeu derrière un environnement neutre (yuro3/shim.js) ; dans l'écran de combat, le jeu tourne dans la vraie page.
   Fichier généré par tools/build-engine3.py. */
(function(G){
var YV='%s';
var FILES=%s;
// Base des fichiers : dossier de ce script (worker classique) ; un worker « blob » doit poser self.__bfBase (URL du site) avant importScripts.
var BASE=G.__bfBase||(function(){try{var h=String(G.location&&G.location.href||'');return /^blob:|^data:/.test(h)?'':h.replace(/[^\/]*$/,'');}catch(e){return '';}})();
if(typeof importScripts==='function'&&typeof towerActCore==='undefined'){importScripts(BASE+'yuro3/shim.js?v='+YV);FILES.forEach(function(f){try{importScripts(BASE+'yuro3/'+f+'?v='+YV);}catch(e){}});}
})(typeof self!=='undefined'?self:globalThis);
''' % (MAN.get('v') or MAN.get('at','')[:10].replace('-',''), json.dumps(files))
body=open(os.path.join(HERE,'engine3-body.js')).read().replace('/*DUEL*/',duel)
open(os.path.join(ROOT,'engine3.js'),'w').write(head+body)
print('engine3.js',len(head+body))
