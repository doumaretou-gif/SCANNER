# Scanner — documents

Application web (PWA) pour numériser des documents depuis l'iPhone : prise de photo,
détourage automatique, redressement de perspective, filtres, OCR en français et export PDF.
Le tout en un seul fichier, sans serveur.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | L'application complète (HTML + CSS + JavaScript). |
| `manifest.json` | Décrit l'app pour l'installation (nom, icônes, couleurs, plein écran). |
| `sw.js` | Service worker : installation + fonctionnement hors-ligne de l'interface. |
| `icon-180.png` | Icône utilisée par iOS sur l'écran d'accueil. |
| `icon-192.png` / `icon-512.png` | Icônes pour Android et le manifeste. |
| `icon-512-maskable.png` | Icône « adaptative » (Android). |

⚠️ Garde tous ces fichiers **dans le même dossier**, à la **racine** du dépôt.

## Publier sur GitHub Pages

1. Crée un nouveau dépôt sur GitHub (par ex. `scanner`), en **public**.
2. Téléverse **tous** les fichiers de ce dossier à la racine du dépôt
   (bouton *Add file → Upload files*, puis *Commit*).
3. Va dans **Settings → Pages**.
4. Sous *Build and deployment → Source*, choisis **Deploy from a branch**.
5. Branche : `main`, dossier : `/ (root)`. Clique sur **Save**.
6. Patiente ~1 minute : l'URL apparaît en haut de la page, du type
   `https://TON-PSEUDO.github.io/scanner/`.

## Installer sur l'iPhone

1. Ouvre l'URL ci-dessus dans **Safari**.
2. Touche le bouton **Partager** (carré avec une flèche vers le haut).
3. Choisis **« Sur l'écran d'accueil »**.

L'app s'ouvre alors en plein écran, avec son icône, comme une application normale.

## Bon à savoir

- La **détection des bords** (OpenCV), l'**OCR** (Tesseract) et l'**import de PDF** (pdf.js)
  chargent leurs outils depuis Internet au premier usage. Garde une connexion la première fois ;
  ensuite l'interface fonctionne hors-ligne.
- Les pages numérisées sont conservées **le temps de la session** (elles ne sont pas
  sauvegardées si tu fermes l'app). Exporte en PDF ou en texte pour les conserver.
- Si tu modifies l'app et que tes changements n'apparaissent pas, ouvre `sw.js` et
  change `scanner-v1` en `scanner-v2` (cela vide l'ancien cache).

## Tester en local sur PC (facultatif)

Le simple double-clic sur `index.html` ne suffit pas (l'OCR et le service worker
sont bloqués sur un fichier local). Lance un petit serveur depuis le dossier :

```bash
python -m http.server 8000
```

Puis ouvre `http://localhost:8000` dans le navigateur.
