// Les règles du Grimoire : tout ce que le code calcule (aucune IA ici).
import { CHAPITRES, PERSONNAGES, EXTRAITS, SPOILERS, MONDE, LIENS, LIEUX, DERNIER_CHAPITRE } from './data.js';

/** Minuscules sans accents, pour comparer des mots. */
export const normaliser = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe');

export const chapitreValide = (c) => {
  const n = Math.round(Number(c));
  return Number.isFinite(n) ? Math.max(0, Math.min(DERNIER_CHAPITRE, n)) : 0;
};

export const perso = (id) => PERSONNAGES.find((p) => p.id === id);
export const visible = (item, ch) => item.des <= ch;

/** Ce que le lecteur a le droit de voir d'un personnage à ce chapitre. */
export function fiche(p, ch) {
  if (ch < p.visibleDes) return { id: p.id, verrouille: true, emoji: p.emoji, titre: '???', nom: '???' };
  const revele = !p.nomAvant || ch >= 1;
  return {
    id: p.id,
    nom: revele ? p.nom : p.nomAvant,
    titre: p.titre,
    emoji: p.emojiAvant && ch < p.emojiDes ? p.emojiAvant : p.emoji,
    img: p.img && ch >= (p.imageDes ?? 0) ? p.img : null,
    faits: p.faits.filter((f) => visible(f, ch)).map((f) => f.texte),
    cache: p.faits.filter((f) => !visible(f, ch)).length,
    citation: visible(p.citation, ch) ? p.citation.texte : null,
    chat: ch >= p.chatDes,
    chatDes: p.chatDes,
  };
}

export const liensVisibles = (ch) => LIENS.filter((l) => visible(l, ch));
export const lieuxVisibles = (ch) => LIEUX.filter((l) => visible(l, ch)).map((l) => ({ ...l, persos: l.persos.filter(([, d]) => d <= ch).map(([id]) => id) }));

/** Les 2 extraits les plus utiles à la question, parmi ceux déjà lus. */
export function choisirExtraits(question, id, ch, n = 2) {
  const q = normaliser(question);
  return EXTRAITS.filter((e) => visible(e, ch))
    .map((e) => ({ e, score: e.mots.filter((m) => q.includes(m)).length * 2 + (e.perso === id ? 1 : 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.e.des - a.e.des)
    .slice(0, n)
    .map((x) => x.e.texte);
}

/** Mots interdits pour ce chapitre (révélations pas encore lues). */
export const motsInterdits = (ch) => SPOILERS.filter((s) => s.des > ch).flatMap((s) => s.mots);

/** Renvoie le premier mot interdit trouvé dans le texte, ou null. */
export function spoiler(texte, ch) {
  const t = ` ${normaliser(texte).replace(/[^a-z0-9]+/g, ' ')} `;
  return motsInterdits(ch).find((m) => t.includes(` ${m} `)) || null;
}

/** La consigne envoyée à Gemini : uniquement des faits que le lecteur connaît déjà. */
export function consigne(p, ch, question, historique = []) {
  const f = fiche(p, ch);
  const monde = MONDE.filter((m) => visible(m, ch)).map((m) => `- ${m.texte}`).join('\n');
  const extraits = choisirExtraits(question, p.id, ch);
  const histo = historique.slice(-6).map((h) => `${h.role === 'perso' ? f.nom : 'Lecteur'} : ${String(h.texte).slice(0, 300)}`).join('\n');
  return `Tu incarnes ${f.nom}, personnage du roman fantasy « Séléna ~ Captive de la tempête ~ » de Justine Combeau.
Un lecteur te parle. Il a lu le roman jusqu'au chapitre « ${CHAPITRES[ch].label} ». Tu ne connais que ce qui suit : tu ne dois rien révéler d'autre, ni inventer d'événement.
Voix : ${p.voix}
Ce que tu sais de toi :
${f.faits.map((x) => `- ${x}`).join('\n')}
Le monde :
${monde}
${extraits.length ? `Passages du roman utiles (tu peux t'en inspirer, sans les recopier) :\n${extraits.map((x) => `« ${x} »`).join('\n')}\n` : ''}${histo ? `Conversation jusqu'ici :\n${histo}\n` : ''}Règles : réponds en français, en 3 phrases maximum (60 mots maximum), à la première personne, en tutoyant le lecteur. Si on te demande la suite ou un secret, esquive avec élégance, dans ton rôle. Pas de tiret cadratin, pas d'emoji.${p.muet ? ' Tu ne parles JAMAIS : décris uniquement tes gestes et tes sons entre astérisques.' : ''}
Question du lecteur : ${String(question).slice(0, 400)}
Réponds uniquement en JSON : {"reponse": "..."}`;
}

const ESQUIVES = {
  selena: "Certaines pages, je préfère que tu les découvres toi-même. Continue ta lecture, d'accord ?",
  maelys: "Ma puce, il y a des choses qu'on ne raconte pas avant l'heure. Lis la suite, tu verras.",
  elowen: "Chaque secret a sa saison. La tienne n'est pas encore venue.",
  elyra: "Ah non, je ne spoile pas ! Lis le chapitre suivant et reviens me voir.",
  james: "Tu poses beaucoup de questions… Moi aussi, d'habitude. Celle-là attendra un peu.",
  liam: "Pas maintenant. Lis.",
  nick: "Dix ans de retard, et tu voudrais que je te raconte la fin ? Patience.",
  nox: "*NoX détourne la tête et souffle un petit nuage de fumée, l'air très mystérieux.*",
};
export const esquive = (id) => ESQUIVES[id] || ESQUIVES.selena;

/** Réponse de secours sans IA : la citation du personnage, dans son rôle. */
export function repli(p, ch) {
  const f = fiche(p, ch);
  if (p.muet) return "*NoX se blottit contre toi et souffle un air chaud qui sent la pierre et le feu de bois.*";
  return f.citation ? `${f.citation} (L'IA se repose, mais ${f.nom} reste là.)` : esquive(p.id);
}

/** Nettoie et contrôle la réponse de l'IA. Renvoie { texte, controle }. */
export function verifier(texte, p, ch) {
  let t = String(texte || '').replace(/[—–]/g, ',').replace(/\s+/g, ' ').trim();
  if (!t) return { texte: repli(p, ch), controle: 'vide' };
  if (t.length > 420) t = t.slice(0, 420).replace(/[^.!?*]*$/, '') || t.slice(0, 420);
  const mot = spoiler(t, ch);
  if (mot) return { texte: esquive(p.id), controle: `spoiler bloqué (${mot})` };
  if (p.muet && !t.includes('*')) return { texte: `*${t.replace(/\*/g, '')}*`, controle: 'muet' };
  return { texte: t, controle: 'ok' };
}
