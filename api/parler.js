// POST /api/parler { perso, chapitre, question, historique } -> { reponse, source, controle }
// Le code choisit les faits et les extraits déjà lus, Gemini écrit la réplique, le code la contrôle.
import { generateJson } from './_gemini.js';
import { perso, chapitreValide, consigne, verifier, repli } from '../public/regles.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ erreur: 'POST attendu' });
  const { perso: id, chapitre, question, historique } = req.body || {};
  const p = perso(id);
  const ch = chapitreValide(chapitre);
  const q = String(question || '').trim().slice(0, 400);
  if (!p) return res.status(400).json({ erreur: 'personnage inconnu' });
  if (!q) return res.status(400).json({ erreur: 'question vide' });
  if (ch < p.chatDes) return res.status(403).json({ erreur: 'pas encore rencontré' });
  const histo = Array.isArray(historique) ? historique.filter((h) => h && typeof h.texte === 'string') : [];
  try {
    const out = await generateJson(consigne(p, ch, q, histo), { temperature: 0.85 });
    const { texte, controle } = verifier(out?.reponse, p, ch);
    return res.status(200).json({ reponse: texte, source: 'ia', controle });
  } catch (e) {
    return res.status(200).json({ reponse: repli(p, ch), source: 'secours', controle: e.code === 'no_key' ? 'pas de clé' : 'IA indisponible' });
  }
}
