# Le Grimoire de Séléna

L'univers interactif du roman fantasy/romance **« Séléna ~ Captive de la tempête ~ »** de Justine Combeau.
Jour 10/10 du défi « 10 jours, 10 projets IA ».

## Les trois salles
- 🗺️ **La carte d'Astraleth** : des lanternes sur les lieux du tome 1, avec leur histoire et les personnages qu'on y croise.
- 📜 **Les personnages** : 8 fiches (portrait, faits, citation exacte du roman, liens) et un graphe des relations.
- 🕯️ **Parler à…** : chaque personnage répond dans son rôle, avec sa voix. NoX, le dragon, ne parle jamais : il répond par des gestes.

## Zéro spoiler
Le lecteur choisit le chapitre où il en est. Chaque fait, lien, lieu, extrait et personnage porte le chapitre de sa révélation : le grimoire n'affiche que ce qui a déjà été lu, et cache le reste (« 🔒 3 secrets à découvrir »).

## Le code calcule, l'IA restitue, l'autrice valide
1. **Le code** (`public/regles.js`) filtre les faits déjà lus, choisit les 2 extraits du roman les plus proches de la question et construit la consigne.
2. **Gemini** (`api/parler.js`) écrit uniquement la réplique du personnage, à partir de ces faits.
3. **Le code** contrôle la réponse : longueur, tirets, NoX muet, et une liste de mots interdits par chapitre. Une réponse qui spoile est remplacée par une esquive dans le rôle.
4. **L'autrice** valide toutes les données dans `public/data.js`.

Sans clé ou si l'IA ne répond pas, le personnage répond avec sa citation du roman.

## Lancer
```bash
npm test              # tests (node --test)
GEMINI_API_KEY=... node dev.js   # http://localhost:3000
```
Démo sans IA : `/?demo`. Ouvrir à un chapitre : `/?chapitre=20&salle=persos`.

Déploiement Vercel : aucun build, ajouter la variable `GEMINI_API_KEY` (et `GEMINI_MODEL` optionnel, par défaut `gemini-3.8-flash,gemini-flash-lite-latest`).

Univers, personnages, carte et portraits © Justine Combeau.
