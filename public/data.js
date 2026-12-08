// Données du Grimoire, tirées du tome 1 de « Séléna ~ Captive de la tempête ~ » (Justine Combeau).
// Chaque info porte `des` : l'index du chapitre à partir duquel le lecteur a le droit de la connaître.
// 99 = jamais révélé par le grimoire (fin du tome).

const P = (partie, titres, debut) => titres.map((t, i) => ({ id: debut + i, label: `${partie} · ${['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][i]}. ${t}` }));

export const CHAPITRES = [
  { id: 0, label: "Prologue · L'Incident" },
  ...P('Partie 1', ['Les Ruines du Silence', 'Le Garçon disparu', 'Les Funérailles', 'La Forteresse de Verre', 'Lettres à un absent', 'Les Sanglots de la Source', "Les Portes d'Elenmyr", "De l'autre côté du portail", 'Le Calme sous la Surface', "Les Cendres de l'Éveil", "L'Œuf d'obsidienne", 'Le Souffle de NoX'], 1),
  ...P('Partie 2', ["L'Avis de décès", 'Lunareth', 'Les Courants Croisés', 'La Collision des Destins', 'Ce que la fiole a senti', "L'Appât et la Ligne", 'Le Miroir des Illusions', "Les Canaux d'Harmonia", "Elyra n'aime pas James", 'Lettre à Nono', 'Les Fissures', 'La Fissure du Pacte'], 13),
  ...P('Partie 3', ["L'Invasion de l'Allée des Saules", "L'Éclatement des Cendres", 'Au Cœur du Brasier', 'La Révélation sous les Cendres', 'Le Sanctuaire du Sommeil', 'Dix ans de retard', 'Ce qui reste des murs', 'Le Choix de Séléna', 'Les Quatre Portes ouvertes', 'Ce que le loup se rappelle', "L'Œil de la tempête", "Les Saisons de l'allée des Saules"], 25),
  ...P('Partie 4', ['La Maison qui chante', 'Le Premier Envol', 'Blackwood & Fenrir', 'Les Conditions', 'Vol de nuit', 'La Demande', 'Ce que la fiole a senti', "Les Noces de l'allée des Saules"], 37),
  { id: 45, label: 'Épilogue · La dernière page' },
];
export const DERNIER_CHAPITRE = 45;

export const MONDE = [
  { des: 0, texte: "Astraleth compte cinq royaumes : Elenmyr (les elfes et les hauts magiciens), Solvane (capitale Harmonia), Ulvaren (le pays des loups), Nyxhal (celui des vampires) et Ignaris (les volcans et les dragons)." },
  { des: 0, texte: "Le 11 novembre, à Sylvenor, une tornade a ravagé la maison des Elenwë-Vaelaris pendant la fête des 18 ans de Nono et des 12 ans de Séléna." },
  { des: 0, texte: "Séléna, sa tante Maëlys et plus tard leurs amies vivent dans la maison de l'allée des Saules, à Sylvenor." },
  { des: 7, texte: "Les six hauts magiciens d'Elenmyr maîtrisent chacun deux éléments parmi l'Air, l'Eau, la Terre et le Feu." },
];

export const PERSONNAGES = [
  {
    id: 'selena', nom: 'Séléna', titre: 'La captive de la tempête', img: 'img/portraits/selena.jpg', emoji: '🌬️',
    visibleDes: 0, chatDes: 0,
    voix: "Réservée, phrases courtes, un humour discret qui pointe quand elle se sent en sécurité. Elle parle parfois à son journal, « Cher Dies ». Elle porte une culpabilité immense et ne parle jamais légèrement de la tornade.",
    faits: [
      { des: 0, texte: "Séléna Elenwë-Vaelaris, surnommée Léna, signe ainsi son journal qu'elle adresse à « Cher Dies »." },
      { des: 0, texte: "Le jour de la fête de ses 12 ans, sa magie a déclenché une tornade. Elle s'en croit responsable : ses parents sont morts et Nono a disparu." },
      { des: 1, texte: "Ses cheveux sont blancs comme la neige depuis le drame. Ses yeux sont violets." },
      { des: 1, texte: "Elle a juré de ne plus jamais utiliser l'Air ni la Terre et les a enfermés derrière des « portes de fer » dans son esprit." },
      { des: 6, texte: "Vers 16 ans, une troisième magie s'éveille en elle : l'Eau. Elowen l'aide à l'apprivoiser." },
      { des: 10, texte: "Le Feu s'éveille aussi en elle." },
      { des: 18, texte: "Au marché d'Harmonia, elle rencontre James, un jeune homme aux yeux calmes qui la fait rire." },
      { des: 25, texte: "Elle découvre que James l'approchait comme un appât, avec Liam, persuadés qu'elle avait tué Nick." },
      { des: 29, texte: "Elle retrouve Nick, vivant, au Sanctuaire de cristal." },
      { des: 33, texte: "Elle ouvre enfin ses quatre portes et maîtrise les quatre éléments." },
    ],
    citation: { des: 1, texte: "Je ne veux plus jamais faire de mal à personne." },
  },
  {
    id: 'maelys', nom: 'Maëlys', titre: 'La tante et marraine', img: 'img/portraits/maelys.jpg', emoji: '🛡️',
    visibleDes: 0, chatDes: 1,
    voix: "Douce et maternelle, elle dit « ma puce » et « ma grande ». Inquiète mais solide, elle protège avant tout.",
    faits: [
      { des: 0, texte: "Maëlys est la tante et la marraine de Séléna, sœur de son père Erynor, mort dans la tornade." },
      { des: 1, texte: "Sa magie est apaisante : une aura de calme et un bouclier qui enveloppe comme une couverture." },
      { des: 1, texte: "Après le drame, elle élève Séléna et la protège de l'enquête de police." },
      { des: 5, texte: "Quand Séléna approche de 16 ans, elle comprend qu'elle ne pourra plus la contenir seule et appelle son amie Elowen." },
    ],
    citation: { des: 1, texte: "Regarde-moi, ma grande. Respire avec moi." },
  },
  {
    id: 'elowen', nom: 'Elowen', titre: "La haute magicienne d'Elenmyr", img: 'img/portraits/elowen.jpg', emoji: '🌿',
    visibleDes: 5, chatDes: 7,
    voix: "Voix mélodieuse et solennelle, phrases imagées, comme si elle lisait une prophétie ancienne. Bienveillante mais exigeante, elle ne ment jamais pour consoler.",
    faits: [
      { des: 6, texte: "Elowen est la plus puissante magicienne d'Elenmyr, l'une des six hauts magiciens. Elle vit à Lunareth, au cœur de la forêt." },
      { des: 7, texte: "Elle maîtrise l'Eau et la Terre. Elle est elfe, aux yeux vert forêt qui semblent lire à travers les âmes." },
      { des: 7, texte: "Elle devient la maîtresse de magie de Séléna, en commençant par l'Eau, et laisse l'Air et la Terre dormir sous clé." },
      { des: 7, texte: "Elle est la mère d'Elyra et une vieille amie de Maëlys." },
    ],
    citation: { des: 7, texte: "Essayer de l'arrêter, c'est comme demander à ton cœur de cesser de battre sous prétexte qu'il bat trop fort." },
  },
  {
    id: 'elyra', nom: 'Elyra', titre: 'La meilleure amie', img: 'img/portraits/elyra.jpg', emoji: '🌸',
    visibleDes: 7, chatDes: 7,
    voix: "Spontanée, familière, drôle, elle tutoie tout le monde et dit ce qu'elle pense. Très protectrice envers Séléna, elle taquine sa mère et se méfie des beaux parleurs.",
    faits: [
      { des: 7, texte: "Elyra est la fille d'Elowen, une elfe à peine plus âgée que Séléna, aux yeux verts et aux cheveux châtains." },
      { des: 7, texte: "Sa magie est plus faible : elle fait pousser les fleurs un peu trop vite et rate ses sortilèges de lévitation." },
      { des: 7, texte: "Elle devient la meilleure amie de Séléna et refuse de la laisser sombrer." },
      { des: 16, texte: "Elle se méfie de James dès leur première rencontre." },
    ],
    citation: { des: 7, texte: "Ne fais pas attention à ma mère, elle parle toujours comme si elle lisait une prophétie ancienne." },
  },
  {
    id: 'james', nom: 'James', titre: 'Le garçon du marché', img: 'img/portraits/james.jpg', emoji: '🌊',
    visibleDes: 16, chatDes: 18,
    voix: "Charmeur, plein d'autodérision, il pose beaucoup de questions sur ce que l'autre aime. Calme comme un lac. Il ne prononce jamais le nom de l'ami qu'il a perdu.",
    faits: [
      { des: 16, texte: "Un jeune homme aux yeux calmes, avec une fossette d'un seul côté, croisé à Harmonia." },
      { des: 18, texte: "Il dit être étudiant et fils d'une boulangère. Il rate toutes ses tartes et fredonne faux." },
      { des: 19, texte: "Il a perdu quelqu'un il y a dix ans : un ami avec qui il a grandi, presque un frère, jamais retrouvé." },
      { des: 25, texte: "Il approchait Séléna comme un appât, avec Liam, pour venger Nick." },
      { des: 31, texte: "Il s'appelle James Blackwood. Né chez les loups à Varghaim, il est humain, et ses parents l'ont caché toute sa vie." },
      { des: 32, texte: "Il avoue publiquement avoir triché pour entrer à l'académie." },
      { des: 36, texte: "Avec Liam, il ouvre une agence d'enquêtes à Harmonia : Blackwood & Fenrir." },
    ],
    citation: { des: 18, texte: "Moi, je suis une catégorie de désastre à part entière." },
  },
  {
    id: 'liam', nom: 'Liam', titre: "L'ami au regard dur", img: 'img/portraits/liam.jpg', emoji: '🐾', emojiAvant: '⚔️', emojiDes: 25,
    visibleDes: 16, chatDes: 25,
    voix: "Bourru, direct, phrases courtes, la colère à fleur de peau mais une loyauté totale. Il sent les mensonges et le dit.",
    faits: [
      { des: 16, texte: "L'ami de James, qui fixe Séléna avec une haine qu'elle ne comprend pas." },
      { des: 25, texte: "Liam Fenrir est un loup de Varghaim et le frère de Nick. Il croyait que Séléna avait tué son frère." },
      { des: 29, texte: "Il retrouve son frère au Sanctuaire de cristal. Leur père est l'Alpha de la meute." },
      { des: 36, texte: "Il propose à James d'ouvrir une agence : « un loup qui sent les mensonges et un humain qui sait les raconter »." },
    ],
    citation: { des: 25, texte: "On a besoin de toi. Viens." },
  },
  {
    id: 'nick', nom: 'Nick', nomAvant: 'Nono', titre: "L'ami disparu", img: null, emoji: '🐺', emojiAvant: '🕯️', emojiDes: 29,
    visibleDes: 0, chatDes: 30, imageDes: 99,
    voix: "Chaleureux et taquin comme un grand frère d'autrefois, devenu plus grave. Il cherche encore ses repères après dix ans perdus et parle à Séléna avec une tendresse protectrice.",
    faits: [
      { des: 0, texte: "Nono avait 18 ans le jour de la fête et devait partir étudier à Solvane la semaine suivante." },
      { des: 1, texte: "Nick Fenrir a été porté disparu dans la tornade du 11 novembre." },
      { des: 13, texte: "Son décès est officiellement prononcé." },
      { des: 29, texte: "Il est vivant : il a dormi dix ans au Sanctuaire de cristal." },
      { des: 29, texte: "Il est loup, Alpha de naissance. Ses yeux noisette s'allument de rouge quand le loup monte." },
      { des: 30, texte: "Il découvre qu'il a dormi dix ans et que son petit frère Liam a vieilli sans lui." },
    ],
    citation: { des: 29, texte: "Tu as réussi… Tu as tenu bon." },
  },
  {
    id: 'nox', nom: 'NoX', titre: "Le dragon d'obsidienne", img: null, emoji: '🐉',
    visibleDes: 11, chatDes: 12, imageDes: 99, muet: true,
    voix: "NoX ne parle jamais. Il répond uniquement par des gestes, des sons et des réactions décrits entre astérisques.",
    faits: [
      { des: 12, texte: "Un petit dragon noir sorti d'un œuf d'obsidienne, plus petit qu'un chat et brûlant, aux yeux violets presque comme ceux de Séléna." },
      { des: 12, texte: "Séléna l'a nommé NoX : « comme la nuit, et comme quelqu'un que j'aimais beaucoup », en souvenir de Nono." },
      { des: 12, texte: "Il ne parle jamais. Il vit dans l'ombre de Séléna et veille sur elle." },
      { des: 18, texte: "Il grogne contre James." },
    ],
    citation: { des: 12, texte: "Comme la nuit. Et comme quelqu'un que j'aimais beaucoup." },
  },
];

export const LIENS = [
  { a: 'selena', b: 'maelys', type: 'tante et marraine', des: 0 },
  { a: 'selena', b: 'nick', type: "ami d'enfance", des: 0 },
  { a: 'maelys', b: 'elowen', type: 'vieilles amies', des: 6 },
  { a: 'elowen', b: 'elyra', type: 'mère et fille', des: 7 },
  { a: 'selena', b: 'elowen', type: 'maîtresse de magie', des: 7 },
  { a: 'selena', b: 'elyra', type: 'meilleures amies', des: 7 },
  { a: 'selena', b: 'nox', type: 'son dragon', des: 12 },
  { a: 'james', b: 'liam', type: "amis d'enfance", des: 16 },
  { a: 'selena', b: 'james', type: 'rencontre au marché', des: 18 },
  { a: 'liam', b: 'nick', type: 'frères', des: 25 },
  { a: 'james', b: 'nick', type: 'presque un frère', des: 25 },
];

// Extraits exacts du tome 1, avec les mots qui les rendent utiles à une question.
export const EXTRAITS = [
  { des: 0, perso: 'selena', mots: ['nono', 'fete', 'anniversaire', 'manquer', 'dies'], texte: "Cher Dies, Aujourd'hui, c'est la fête ! Nono a dix-huit ans, et comme il part étudier à Solvane la semaine prochaine, Maman a décidé qu'on fêterait aussi mes douze ans. […] Moi, je crois surtout qu'il va me manquer." },
  { des: 1, perso: 'selena', mots: ['magie', 'air', 'terre', 'peur', 'pouvoir', 'utiliser'], texte: "Je ne veux plus jamais l'utiliser, Maëlys. Plus jamais. L'Air, la Terre... Je vais tout enterrer en moi. Je ne veux plus jamais faire de mal à personne." },
  { des: 1, perso: 'maelys', mots: ['calme', 'peur', 'respirer', 'panique', 'aide'], texte: "Séléna, regarde-moi. Regarde-moi, ma grande. Respire avec moi." },
  { des: 6, perso: 'maelys', mots: ['elowen', 'puissante', 'aide', 'magicienne'], texte: "Je vais appeler une vieille amie. Quelqu'un en qui j'ai une confiance absolue et qui vit à Lunareth. Elowen, la plus puissante magicienne d'Elenmyr." },
  { des: 7, perso: 'elowen', mots: ['magie', 'arreter', 'sang', 'coeur', 'pouvoir', 'eau'], texte: "Ta magie fait partie de ton sang, Séléna. Essayer de l'arrêter, c'est comme demander à ton cœur de cesser de battre sous prétexte qu'il bat trop fort." },
  { des: 7, perso: 'elyra', mots: ['mere', 'elowen', 'salut', 'cheveux', 'rencontre'], texte: "Salut, moi, c'est Elyra. Ne fais pas attention à ma mère, elle parle toujours comme si elle lisait une prophétie ancienne. Tes cheveux sont incroyables, au fait." },
  { des: 7, perso: 'elyra', mots: ['magie', 'fleurs', 'pouvoir', 'sortilege'], texte: "Moi, le maximum que je fais, c'est faire pousser des fleurs un peu trop vite et rater mes sortilèges de lévitation." },
  { des: 8, perso: 'elyra', mots: ['royaumes', 'monde', 'loups', 'vampires', 'dragons', 'elenmyr', 'carte'], texte: "Ulvaren, le pays des loups. Nyxhal, celui des vampires. Et au-delà des volcans, Ignaris. Les dragons." },
  { des: 12, perso: 'nox', mots: ['nom', 'nox', 'dragon', 'nuit', 'oeuf'], texte: "NoX, répéta-t-elle, plus doucement. Comme la nuit. Et comme quelqu'un que j'aimais beaucoup." },
  { des: 18, perso: 'james', mots: ['tarte', 'cuisine', 'mere', 'desastre', 'boulangere'], texte: "Moi, je suis une catégorie de désastre à part entière. La semaine dernière, j'ai voulu faire une tarte aux pommes. Pour impressionner ma mère." },
  { des: 19, perso: 'james', mots: ['perdu', 'ami', 'frere', 'dix', 'triste'], texte: "Moi aussi, j'ai perdu quelqu'un. Il y a dix ans. […] Un ami. On a grandi ensemble. C'était… c'était plus qu'un ami. Un frère, presque." },
  { des: 29, perso: 'nick', mots: ['retrouvailles', 'tenu', 'reussi', 'reveil', 'selena'], texte: "Séléna… Tu as réussi… Tu as tenu bon." },
  { des: 30, perso: 'nick', mots: ['dix', 'ans', 'souvenir', 'dormi', 'liam'], texte: "Liam, pourquoi tu as l'air si vieux ?" },
  { des: 36, perso: 'liam', mots: ['agence', 'enquete', 'james', 'equipe', 'mensonges'], texte: "Il dit qu'un loup qui sent les mensonges et un humain qui sait les raconter, ça fait une bonne équipe." },
];

// Mots qui trahissent une révélation : la réponse est refusée si le lecteur n'en est pas là.
export const SPOILERS = [
  { des: 13, mots: ['avis de deces'] },
  { des: 25, mots: ['appat', 'piege', 'vengeance', 'frere de nick', 'liam fenrir'] },
  { des: 29, mots: ['vivant', 'sanctuaire du sommeil', 'dormi dix ans', 'alpha', 'reveil de nick'] },
  { des: 31, mots: ['blackwood', 'moira', 'ne chez les loups'] },
  { des: 33, mots: ['quatre elements', 'quatre portes'] },
  { des: 36, mots: ['agence'] },
  { des: 99, mots: ['mariage', 'marie', 'mariee', 'noces', 'velmorra', 'fiance', 'epouse', 'demande en'] },
];

// Lieux de la carte d'Astraleth (x, y en % de l'image ; persos = [id, chapitre où le lien est révélé]).
export const LIEUX = [
  { id: 'sylvenor', nom: 'Sylvenor', x: 34.5, y: 46.5, des: 0, persos: [['selena', 0], ['maelys', 0], ['nick', 0]], texte: "Petite ville d'Elenmyr, presque sur la frontière de Solvane. C'est là, dans la maison de l'allée des Saules, que vit Séléna, et là que la tornade a tout emporté un 11 novembre." },
  { id: 'harmonia', nom: 'Harmonia', x: 54.5, y: 40.5, des: 0, persos: [['james', 18], ['liam', 16]], texte: "La capitale de Solvane, ses médecins, son marché et ses canaux. C'est sur sa place que Séléna croise un jeune homme aux yeux calmes." },
  { id: 'lunareth', nom: 'Lunareth', x: 31.5, y: 32.3, des: 6, persos: [['elowen', 6], ['elyra', 7]], texte: "Au cœur de la forêt d'Elenmyr, la demeure d'Elowen, la plus puissante magicienne du royaume, et de sa fille Elyra." },
  { id: 'sanctuaire', nom: 'Sanctuaire de cristal', x: 17.5, y: 29.5, des: 29, persos: [['nick', 29]], texte: "Un sanctuaire de cristal à la lueur bleue, caché dans la forêt d'Elenmyr. Ce qui y dormait a changé le destin de tous." },
  { id: 'varghaim', nom: 'Varghaim', x: 36.5, y: 20.5, des: 8, persos: [['liam', 25], ['nick', 29]], texte: "La cité des loups d'Ulvaren, au pied des Monts Hurlevent, où règne la meute de l'Alpha." },
  { id: 'ignaris', nom: 'Ignaris', x: 40, y: 82, des: 8, persos: [['nox', 12]], texte: "Au-delà des volcans, le royaume des dragons. Elyra s'arrête toujours un peu plus longtemps sur ce nom." },
  { id: 'nyxhal', nom: 'Nyxhal', x: 79, y: 36, des: 8, persos: [], texte: "Le royaume des vampires, derrière la Frontière interdite. Le tome 1 n'en dit pas plus… pour l'instant." },
];
