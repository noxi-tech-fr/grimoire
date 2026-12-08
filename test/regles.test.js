import test from 'node:test';
import assert from 'node:assert/strict';
import { PERSONNAGES, EXTRAITS, LIEUX } from '../public/data.js';
import { fiche, perso, spoiler, verifier, choisirExtraits, consigne, lieuxVisibles, chapitreValide } from '../public/regles.js';

test('Nick et NoX restent verrouillés ou sans image avant leur chapitre', () => {
  assert.equal(fiche(perso('nox'), 5).verrouille, true);
  assert.equal(fiche(perso('nick'), 0).nom, 'Nono');
  assert.equal(fiche(perso('nick'), 20).chat, false);
  assert.equal(fiche(perso('nick'), 45).img, null);
});

test('une fiche ne montre que les faits déjà lus', () => {
  const f = fiche(perso('james'), 20);
  assert.ok(!f.faits.join(' ').includes('appât'));
  assert.ok(f.cache > 0);
  assert.ok(fiche(perso('james'), 31).faits.join(' ').includes('Blackwood'));
});

test('le contrôle bloque les spoilers et la fin du tome', () => {
  assert.equal(spoiler("Nick est vivant, je le sais", 20), 'vivant');
  assert.equal(spoiler("Nick est vivant, je le sais", 30), null);
  assert.ok(spoiler('Notre mariage sera magnifique', 45));
  const v = verifier('James Blackwood est mon ami.', perso('liam'), 26);
  assert.match(v.controle, /spoiler/);
});

test('NoX ne parle jamais', () => {
  assert.match(verifier('Je suis content', perso('nox'), 20).texte, /^\*.*\*$/);
});

test('extraits et consigne ne contiennent que du déjà lu', () => {
  assert.deepEqual(choisirExtraits('tu as perdu un ami ?', 'james', 10), []);
  for (const p of PERSONNAGES) {
    for (const ch of [0, 12, 20, 28, 45]) {
      if (ch < p.chatDes) continue;
      const c = consigne(p, ch, 'Raconte-moi la fin', []);
      const sansQuestion = c.split('Question du lecteur')[0];
      assert.equal(spoiler(sansQuestion, ch), null, `${p.id} chapitre ${ch}`);
    }
  }
});

test('données cohérentes', () => {
  assert.equal(chapitreValide('999'), 45);
  for (const e of EXTRAITS) assert.ok(perso(e.perso), e.perso);
  for (const l of LIEUX) for (const [id] of l.persos) assert.ok(perso(id), id);
  assert.ok(lieuxVisibles(0).every((l) => l.des === 0));
});
