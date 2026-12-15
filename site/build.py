#!/usr/bin/env python3
"""Construit site/kapam-site.js, le script unique du site Kapam (script de site Webflow « KapamSite »).

Usage : python3 site/build.py 1.0.1   (numéro de version du script, à reporter dans Webflow)

- modules/h*.js : partie en-tête, lancée tout de suite, pendant la lecture de la page
  (styles posés avant l'affichage, vidéos bloquées avant leur chargement).
- modules/f*.js : partie pied de page, lancée quand la page est lue en entier
  (document.readyState « interactive »), donc après jQuery, webflow.js et le code du pied
  de page du site, et avant les modules différés comme site.js de Nathan. C'est la place
  qu'avaient les anciens scripts de site en pied de page.
- Chaque module tourne dans un try/catch : une erreur dans l'un n'arrête pas les autres.
- Affiche l'empreinte SRI (sha384) à donner à Webflow avec l'adresse jsDelivr du commit.
"""
import base64
import hashlib
import pathlib
import re
import sys

ICI = pathlib.Path(__file__).resolve().parent
MODULES = sorted((ICI / 'modules').glob('*.js'))
SORTIE = ICI / 'kapam-site.js'


def nom(chemin):
    m = re.match(r'/\* (\S+) ', chemin.read_text(encoding='utf-8'))
    return m.group(1) if m else chemin.stem


def bloc(chemin, retrait):
    code = chemin.read_text(encoding='utf-8').rstrip('\n')
    corps = '\n'.join((retrait + '  ' + l) if l.strip() else '' for l in code.split('\n'))
    return f"{retrait}lance('{nom(chemin)}', function () {{\n{corps}\n{retrait}}});\n"


def main():
    if len(sys.argv) != 2 or not re.fullmatch(r'\d+\.\d+\.\d+', sys.argv[1]):
        sys.exit('Usage : python3 site/build.py X.Y.Z')
    version = sys.argv[1]
    tete = [m for m in MODULES if m.name.startswith('h')]
    pied = [m for m in MODULES if m.name.startswith('f')]
    js = f"""/*! Kapam · script unique du site (KapamSite {version}).
   Construit par site/build.py à partir de site/modules/ : ne pas modifier ce fichier à la main.
   En-tête : {', '.join(nom(m) for m in tete)}.
   Pied de page : {', '.join(nom(m) for m in pied)}. */
(function () {{
  if (window.__kapamSite) return;
  var K = window.__kapamSite = {{ version: '{version}', modules: {{}}, erreurs: [] }};
  function lance(nom, fn) {{
    try {{ fn(); K.modules[nom] = true; }}
    catch (e) {{
      K.modules[nom] = false;
      K.erreurs.push(nom);
      if (window.console) console.error('[KapamSite] ' + nom, e);
    }}
  }}

  /* ---------- En-tête : tout de suite ---------- */
{''.join(bloc(m, '  ') for m in tete)}
  /* ---------- Pied de page : page lue en entier, avant les modules différés ---------- */
  function pied() {{
{''.join(bloc(m, '    ') for m in pied)}  }}

  if (document.readyState === 'loading') {{
    var fait = false;
    var go = function () {{
      if (fait || document.readyState === 'loading') return;
      fait = true;
      document.removeEventListener('readystatechange', go);
      document.removeEventListener('DOMContentLoaded', go);
      pied();
    }};
    document.addEventListener('readystatechange', go);
    document.addEventListener('DOMContentLoaded', go);
  }} else {{
    pied();
  }}
}})();
"""
    SORTIE.write_text(js, encoding='utf-8')
    sri = 'sha384-' + base64.b64encode(hashlib.sha384(js.encode('utf-8')).digest()).decode()
    print(f'{SORTIE.name} : {len(js.encode())} octets, {len(tete)} modules en-tête, {len(pied)} pied de page')
    print('SRI', sri)


if __name__ == '__main__':
    main()
