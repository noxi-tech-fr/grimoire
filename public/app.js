import { CHAPITRES, PERSONNAGES } from './data.js';
import { fiche, perso, chapitreValide, liensVisibles, lieuxVisibles, repli } from './regles.js';

const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const params = new URLSearchParams(location.search);
const DEMO = params.has('demo');

const etat = {
  ch: chapitreValide(params.get('chapitre') ?? localStorage.getItem('grimoire-chapitre') ?? 0),
  salle: 'carte',
  interlocuteur: null,
  fils: {}, // historique par personnage
};

/* ---------- Chapitre lu ---------- */
const select = $('#chapitre');
select.innerHTML = CHAPITRES.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('');
select.value = etat.ch;
select.addEventListener('change', () => {
  etat.ch = chapitreValide(select.value);
  localStorage.setItem('grimoire-chapitre', etat.ch);
  if (etat.interlocuteur && etat.ch < perso(etat.interlocuteur).chatDes) etat.interlocuteur = null;
  toutAfficher();
});

/* ---------- Onglets ---------- */
document.querySelectorAll('[data-salle]').forEach((b) => b.addEventListener('click', () => ouvrirSalle(b.dataset.salle)));
function ouvrirSalle(s) {
  etat.salle = s;
  document.querySelectorAll('[data-salle]').forEach((b) => b.setAttribute('aria-selected', b.dataset.salle === s));
  document.querySelectorAll('.salle').forEach((el) => (el.hidden = el.id !== `salle-${s}`));
}

/* ---------- Carte ---------- */
function afficherCarte() {
  const carte = $('#carte');
  carte.querySelectorAll('.lanterne').forEach((n) => n.remove());
  for (const l of lieuxVisibles(etat.ch)) {
    const b = document.createElement('button');
    b.className = 'lanterne';
    b.style.left = `${l.x}%`;
    b.style.top = `${l.y}%`;
    b.title = l.nom;
    b.innerHTML = `<span class="sr">${esc(l.nom)}</span>`;
    b.addEventListener('click', () => afficherLieu(l));
    carte.append(b);
  }
  $('#lieu').innerHTML = '<p class="indice">Touche une lanterne sur la carte pour découvrir un lieu.</p>';
}
function afficherLieu(l) {
  const persos = l.persos.map((id) => fiche(perso(id), etat.ch)).filter((f) => !f.verrouille);
  $('#lieu').innerHTML = `<h2>${esc(l.nom)}</h2><p>${esc(l.texte)}</p>
    ${persos.length ? `<p class="petit">On y croise :</p><div class="puces">${persos.map((f) => `<button class="puce" data-fiche="${f.id}">${f.emoji} ${esc(f.nom)}</button>`).join('')}</div>` : ''}`;
}

/* ---------- Personnages ---------- */
function vignette(f) {
  if (f.verrouille) return `<button class="carte-perso verrouille" data-fiche="${f.id}" aria-label="Personnage pas encore rencontré"><div class="portrait silhouette">?</div><h3>???</h3><p>Pas encore rencontré</p></button>`;
  const visuel = f.img ? `<img src="${f.img}" alt="${esc(f.nom)}" loading="lazy">` : `<span class="medaillon">${f.emoji}</span>`;
  return `<button class="carte-perso" data-fiche="${f.id}"><div class="portrait">${visuel}</div><h3>${esc(f.nom)}</h3><p>${esc(f.titre)}</p></button>`;
}
function afficherGalerie() {
  $('#galerie').innerHTML = PERSONNAGES.map((p) => vignette(fiche(p, etat.ch))).join('');
  afficherLiens();
}
function afficherLiens() {
  const svg = $('#liens');
  const ids = PERSONNAGES.filter((p) => etat.ch >= p.visibleDes).map((p) => p.id);
  const pos = {};
  ids.forEach((id, i) => {
    const a = (i / ids.length) * Math.PI * 2 - Math.PI / 2;
    pos[id] = [300 + Math.cos(a) * 220, 210 + Math.sin(a) * 160];
  });
  const traits = liensVisibles(etat.ch).filter((l) => pos[l.a] && pos[l.b]).map((l) => {
    const [x1, y1] = pos[l.a], [x2, y2] = pos[l.b];
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><text class="type" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 4}">${esc(l.type)}</text>`;
  }).join('');
  const noeuds = ids.map((id) => {
    const f = fiche(perso(id), etat.ch), [x, y] = pos[id];
    return `<g class="noeud" data-fiche="${id}" tabindex="0"><circle cx="${x}" cy="${y}" r="26"/><text x="${x}" y="${y + 6}" class="emo">${f.emoji}</text><text x="${x}" y="${y + 44}" class="nom">${esc(f.nom)}</text></g>`;
  }).join('');
  svg.innerHTML = traits + noeuds;
}

/* ---------- Fiche détaillée ---------- */
const dialog = $('#fiche');
document.addEventListener('click', (e) => {
  const cible = e.target.closest('[data-fiche]');
  if (cible) ouvrirFiche(cible.dataset.fiche);
  const parle = e.target.closest('[data-parler]');
  if (parle) { dialog.close(); choisirInterlocuteur(parle.dataset.parler); ouvrirSalle('parler'); }
  if (e.target === dialog || e.target.closest('.fermer')) dialog.close();
});
function ouvrirFiche(id) {
  const f = fiche(perso(id), etat.ch);
  if (f.verrouille) {
    dialog.innerHTML = `<button class="fermer" aria-label="Fermer">✕</button><div class="fiche-corps"><div class="portrait silhouette grand">?</div><h2>Un visage dans la brume</h2><p>Tu n'as pas encore croisé ce personnage. Continue ta lecture : le grimoire se mettra à jour tout seul.</p></div>`;
    return dialog.showModal();
  }
  const liens = liensVisibles(etat.ch).filter((l) => l.a === id || l.b === id).map((l) => {
    const autre = fiche(perso(l.a === id ? l.b : l.a), etat.ch);
    return `<li><button class="lien-perso" data-fiche="${autre.id}">${autre.emoji} ${esc(autre.nom)}</button> · ${esc(l.type)}</li>`;
  }).join('');
  dialog.innerHTML = `<button class="fermer" aria-label="Fermer">✕</button>
    <div class="fiche-corps">
      <div class="portrait grand">${f.img ? `<img src="${f.img}" alt="${esc(f.nom)}">` : `<span class="medaillon">${f.emoji}</span>`}</div>
      <div>
        <p class="sur-titre">${esc(f.titre)}</p>
        <h2>${f.emoji} ${esc(f.nom)}</h2>
        ${f.citation ? `<blockquote>« ${esc(f.citation)} »</blockquote>` : ''}
        <ul class="faits">${f.faits.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        ${f.cache ? `<p class="secret">🔒 ${f.cache} secret${f.cache > 1 ? 's' : ''} à découvrir en lisant la suite.</p>` : ''}
        ${liens ? `<h3>Liens</h3><ul class="liens-liste">${liens}</ul>` : ''}
        ${f.chat ? `<button class="bouton" data-parler="${f.id}">🕯️ Parler à ${esc(f.nom)}</button>` : ''}
      </div>
    </div>`;
  dialog.showModal();
}

/* ---------- Parler à… ---------- */
const SUGGESTIONS = ['Présente-toi.', 'Que penses-tu de Séléna ?', 'Quel est ton plus grand secret ?', 'Tu as peur de quoi ?'];
function afficherChoix() {
  const dispo = PERSONNAGES.map((p) => fiche(p, etat.ch)).filter((f) => !f.verrouille && f.chat);
  if (!etat.interlocuteur || !dispo.some((f) => f.id === etat.interlocuteur)) etat.interlocuteur = dispo[0]?.id;
  $('#choix-perso').innerHTML = dispo.map((f) => `<button class="puce ${f.id === etat.interlocuteur ? 'actif' : ''}" data-choisir="${f.id}">${f.emoji} ${esc(f.nom)}</button>`).join('');
  $('#choix-perso').querySelectorAll('[data-choisir]').forEach((b) => b.addEventListener('click', () => choisirInterlocuteur(b.dataset.choisir)));
  afficherFil();
}
function choisirInterlocuteur(id) { etat.interlocuteur = id; afficherChoix(); $('#question').focus(); }
function afficherFil() {
  const f = fiche(perso(etat.interlocuteur), etat.ch);
  const fil = etat.fils[etat.interlocuteur] ||= [];
  const accueil = `<div class="bulle perso"><span class="qui">${f.emoji} ${esc(f.nom)}</span>${perso(f.id).muet ? '*NoX ouvre un œil violet et te fixe, très sérieusement.*' : 'Je t\'écoute. Que veux-tu savoir ?'}</div>`;
  $('#fil').innerHTML = accueil + fil.map((m) => m.role === 'lecteur'
    ? `<div class="bulle lecteur">${esc(m.texte)}</div>`
    : `<div class="bulle perso"><span class="qui">${f.emoji} ${esc(f.nom)}</span>${esc(m.texte)}${m.controle && m.controle !== 'ok' ? `<span class="controle">🛡️ ${esc(m.controle)}</span>` : ''}</div>`).join('');
  $('#fil').scrollTop = $('#fil').scrollHeight;
  $('#suggestions').innerHTML = SUGGESTIONS.map((s) => `<button class="suggestion">${esc(s)}</button>`).join('');
  $('#suggestions').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => envoyer(b.textContent)));
}
$('#form-chat').addEventListener('submit', (e) => { e.preventDefault(); envoyer($('#question').value); });

async function envoyer(texte) {
  const q = texte.trim();
  const id = etat.interlocuteur;
  if (!q || !id) return;
  $('#question').value = '';
  const fil = etat.fils[id] ||= [];
  const historique = fil.slice(-6);
  fil.push({ role: 'lecteur', texte: q });
  afficherFil();
  $('#fil').insertAdjacentHTML('beforeend', '<div class="bulle perso attente">✒️ …</div>');
  let rep;
  if (DEMO) rep = { reponse: repli(perso(id), etat.ch), controle: 'mode démo' };
  else {
    try {
      const r = await fetch('/api/parler', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ perso: id, chapitre: etat.ch, question: q, historique }) });
      rep = await r.json();
      if (!r.ok) rep = { reponse: rep.erreur || 'Le grimoire reste muet.', controle: 'erreur' };
    } catch { rep = { reponse: repli(perso(id), etat.ch), controle: 'hors ligne' }; }
  }
  fil.push({ role: 'perso', texte: rep.reponse, controle: rep.controle });
  if (etat.interlocuteur === id) afficherFil();
}

function toutAfficher() { afficherCarte(); afficherGalerie(); afficherChoix(); }
toutAfficher();
ouvrirSalle(params.get('salle') || 'carte');
