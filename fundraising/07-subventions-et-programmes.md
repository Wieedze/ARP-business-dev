# Subventions, programmes et prêts d'honneur

État au 10 novembre 2026. Recherche en lecture seule : aucun formulaire rempli, aucun message envoyé.
Le plan qui en découle est dans `08-plan-de-financement.md`.

**Comment lire ce fichier.**

- **P** : lu sur la page du programme lui même. **S** : source secondaire seulement (annuaire d'aides,
  cabinet, presse). **NV** : non vérifié, rien trouvé qui le confirme.
- Les pages de bpifrance.fr et bpifrance-creation.fr ont refusé la lecture automatique (403) le
  10 novembre 2026. **Toutes les conditions Bpifrance ci dessous viennent donc de sources
  secondaires** et se confirment par téléphone avec Bpifrance Marseille avant de compter dessus.
- Aucun montant ni aucune date n'est inventé. Là où rien n'a été trouvé, c'est écrit.

## Ce qui change tout : micro-entreprise ou société

Ta situation : micro-entrepreneur (entreprise individuelle), pas de société. Le constat, programme par
programme, tient en trois lignes :

1. **Ouvert à une micro-entreprise ou à un porteur de projet :** la subvention Intuition, la Base
   Builder Grant, les prêts d'honneur (Initiative, AMPA, Bpifrance Création-Reprise), l'Incubateur
   Belle de Mai (projets pas encore immatriculés acceptés).
2. **Exige une société :** French Tech Nova (exclut nommément les micro-entrepreneurs), l'appel à
   projets d'innovation Bpifrance et Région, le prêt d'amorçage, le statut JEI. Pour la Bourse French
   Tech, les sources se contredisent ; la lecture prudente est « une société au plus tard à la
   signature ».
3. **Une société de moins d'un an** est le critère d'âge de la Bourse French Tech. Une micro-entreprise
   immatriculée depuis plus d'un an échoue sans doute ce critère ; une SASU créée au bon moment
   remet le compteur à zéro. **À fournir : la date d'immatriculation de ta micro-entreprise et son
   activité déclarée (code APE).**

Deux points fiscaux à valider avec un comptable avant d'encaisser (NV, non recherchés ici) :

- Une subvention ou une bourse versée à une micro-entreprise est en principe une recette, soumise aux
  cotisations et comptée dans le plafond de chiffre d'affaires du régime.
- Une subvention reçue en TRUST ou en USDC soulève en plus la question de sa valorisation en euros à
  la date de réception.

---

## 1. Écosystèmes crypto

### 1.1 Subvention Intuition (Intuition Box, forum Atlas)

| | |
| --- | --- |
| Qui | Intuition, catégorie « Grant Applications » du forum Atlas |
| Montant | Non publié. Demande en USD, en TRUST ou les deux (P). Cohorte 1 : 100 000 USDT pour 9 équipes, annoncée le 4 février 2026, dont Sofia (P). Demandes vues sur le forum : 8 k$ + 10 k TRUST, 30 k$ + 30 k TRUST, 40 050 $ pour Sofia (ce sont des demandes, pas des montants accordés) |
| Capital | Non, subvention |
| Éligibilité | Le modèle demande « team or individual names » : un individu peut candidater (P). Aucune forme juridique exigée trouvée. KYC : NV |
| État | Ouvert en continu, candidature par post public. Dernières candidatures publiées : 26 octobre au 1er novembre 2026 (P) |
| Dossier | Le modèle officiel en 8 parties : présentation (résumé de 100 mots, catégorie), ce que tu construis (problème, solution, stade), équipe et capacité à livrer, montant et jalons (budget par jalon, calendrier, critères de réussite), alignement avec Intuition (primitives utilisées, pourquoi Intuition), vision et pérennité, pièces (démo, dépôt, e-mail, adresse de portefeuille), attestation (P) |
| Délai de décision | Non publié. La page Intuition Box parle de « fast decisions » (P), sans chiffre |
| Adéquation | **La meilleure.** ARP écrit sur le graphe d'Intuition, ses catégories du modèle incluent « Agent/Registry », « AI Context/MCP », « Identity/Reputation », et ses intégrations citées sont MCP, ERC-8004, x402. Sofia est déjà financée dans la cohorte 1 : historique de livraison. **Risque :** deux candidatures voisines sont publiques, AgentId (29 oct. 2026) et AgentWitness (6 oct. 2026). Proposer de s'intégrer plutôt que de concurrencer |
| Sources | [catégorie Grant Applications](https://atlas.discourse.group/c/ecosystem-development/grant-applications/36), [à propos de la catégorie](https://atlas.discourse.group/t/about-the-grant-applications-category/1155), [modèle](https://atlas.discourse.group/t/grant-application-template/), [cohorte 1](https://intuition.box/blog/grant-recipients-cohort-1), [intuition.box](https://intuition.box/), lus le 10 nov. 2026 |

### 1.2 Base Builder Grants

| | |
| --- | --- |
| Qui | Base (Coinbase) |
| Montant | 1 à 5 ETH, rétroactif (P, billet de 2023) |
| Capital | Non |
| Éligibilité | Un projet en ligne, utile et original. Formulaire fiscal W-8 ou W-9 demandé, donc un individu peut recevoir la subvention (P ; W-8BEN pour un non Américain, déduction NV) |
| État | Pas de candidature : Base choisit, et **n'importe qui peut proposer un projet** par un formulaire de nomination (P). Toujours actif en septembre 2026 selon la presse (S) |
| Dossier | Le formulaire de nomination ; ensuite rien, sauf si Base te contacte |
| Délai de décision | Non publié |
| Adéquation | Moyenne à bonne. ARP lit les paiements x402 sur Base et a été testé avec un paiement réel sur Base Sepolia (testnet), mais sa chaîne principale est Intuition. Livrer en public et mentionner Base est le chemin |
| Sources | [paragraph.com/@grants.base.eth](https://paragraph.com/@grants.base.eth/calling-based-builders), [docs.base.org/get-funded](https://docs.base.org/get-started/get-funded), [egamers.io, sept. 2026](https://egamers.io/base-launches-creator-grants-of-up-to-4000-seven-months-after-killing-its-token-rewards/), lus le 10 nov. 2026 |

### 1.3 Base Batches et Base Ecosystem Fund

| | |
| --- | --- |
| Qui | Base, Base Ecosystem Fund (avec Coinbase Ventures) |
| Montant | Base Batches : 100 k$ d'investissement, 8 semaines en ligne, demo day (P). Fonds : pre-seed et seed, ticket non publié (P) |
| Capital | **Oui, c'est un investissement**, pas une subvention. La forme (SAFE ou actions) n'est pas précisée (P) |
| Éligibilité | Équipe sans seed, Base comme réseau principal (P). Une société sera nécessaire pour recevoir un investissement (déduction) |
| État | Batch 004 fermé (candidatures du 19 août au 10 sept. 2026, demo day le 17 nov. 2026 à New York). **Batch 005 : aucune date publiée** ; deux sessions par an laissent penser à février ou mars 2027, NV |
| Adéquation | Faible. ARP n'est pas « Base first », et c'est une demande d'investisseur avant avril 2027 (voir `08`) |
| Sources | [base.org/batches](https://www.base.org/batches), [docs Base Batches](https://docs.base.org/get-started/base-batches), [Base Ecosystem Fund](https://www.base.org/ecosystem-fund), lus le 10 nov. 2026 |

Autres pistes Base vérifiées : les Builder Rewards via Talent Protocol (2 ETH par semaine) sont encore
listées dans la doc Base, mais la campagne serait terminée depuis le 31 janvier 2026 (S) : NV, inactif
probable. Les Base Creator Grants (jusqu'à 4 000 $, septembre 2026) visent les créateurs de contenu, pas
le code. Aucune « retro funding » Base trouvée.

### 1.4 Coinbase Developer Platform et x402

| | |
| --- | --- |
| CDP Builder Grants | Dernière session trouvée : été 2025, 30 k$ pour 13 projets, annoncée le 5 sept. 2025 (P). **Aucune session 2026 trouvée** |
| Founders Fuel (CDP) | Crédits et accompagnement produit, pas d'argent ; demande d'intégrer des outils CDP comme x402 (S, page en 403) |
| x402 Foundation | Sous la Linux Foundation depuis le 2 avril 2026 (P). **Aucun programme de subvention ni de prime trouvé** |
| AgentKit | Aucune subvention 2026 trouvée |
| Adéquation | À surveiller seulement |
| Sources | [CDP summer builder grants](https://www.coinbase.com/developer-platform/discover/launches/summer-builder-grants), [x402 Foundation](https://docs.cdp.coinbase.com/x402/support/x402-foundation), lus le 10 nov. 2026 |

### 1.5 Ethereum Foundation, ESP et équipe IA

| | |
| --- | --- |
| Qui | Ethereum Foundation, Ecosystem Support Program |
| Montant | Variable selon l'appel |
| Capital | Non |
| Éligibilité | Projets open source et non commerciaux ; les structures à but lucratif peuvent candidater. Paiement en ETH, vérification d'identité, lettre de subvention (P) |
| État | **Rien d'ouvert aujourd'hui.** Page Wishlist : « no active wishlists » ; page RFP : « no active Request for Proposals » (P, 10 nov. 2026). Les « small grants » (jusqu'à 30 k$, environ 2 semaines) renvoient une 404 : programme sans doute arrêté, NV |
| Délai | 3 à 6 semaines quand un appel est ouvert (P) |
| Équipe dAI de l'EF | Page sans programme public. La presse dit qu'elle finance l'identité et la réputation des agents en open source, sans procédure de candidature (S). Seul chemin trouvé : les Office Hours ou un contact direct |
| Adéquation | Bonne sur le fond (MIT, ERC-8004), aucune porte ouverte. Surveiller la Wishlist |
| Sources | [esp.ethereum.foundation/applicants](https://esp.ethereum.foundation/applicants), [ai.ethereum.foundation](https://ai.ethereum.foundation/), lus le 10 nov. 2026 |

Aucune subvention ni prime trouvée côté 8004.org. Les prix ERC-8004 apparaissent dans les hackathons
(voir 1.9).

### 1.6 Optimism

Retro Funding en pause : la Fondation ne propose aucune mission en saisons 9 et 10 (P). Le Grants
Council saison 9 a fermé le 20 mai 2026 et visait la DeFi (P). Saison 10 : NV. Intuition n'est pas sur
la Superchain. **Ne pas y passer de temps.**
Sources : [guide saison 9](https://gov.optimism.io/t/guide-to-season-9/10529),
[Grants Council S9](https://gov.optimism.io/t/season-9-grants-council-applications-now-open/10599).

### 1.7 Gitcoin

GG25 prévu au 2e trimestre 2026 autour d'un seul domaine, « probablement d/acc », financé surtout de
l'extérieur (P, billet du 12 janv. 2026). Résultats et dates réelles : NV. GG26 : NV. Aujourd'hui,
gitcoin.co ne liste que TheDAO Security Fund et Protocol Guild. **À surveiller seulement.**
Source : [stratégie Gitcoin 2026](https://gov.gitcoin.co/t/gitcoin-2026-strategy-tl-dr/25049).

### 1.8 Programmes IA, agents et MCP

| Programme | État au 10 nov. 2026 | Adéquation |
| --- | --- | --- |
| Anthropic, Claude for Startups | **Fermé** : « Our current cohort is now full, and we're not accepting new applications right now » (P). Crédits et remises jusqu'à 45 k$, pas d'argent. Forme juridique exigée : non précisée | Crédits utiles pour les mesures ; s'inscrire à la lettre pour la prochaine cohorte. [Lien](https://www.claude.com/programs/startups) |
| Anthropic, fonds MCP ou subvention | Rien trouvé | |
| Agentic AI Foundation (Linux Foundation, MCP) | Aucun programme de subvention trouvé (S) | |
| Arbitrum Foundation | Programmes Trailblazer AI terminés ; le programme de subventions de la Fondation indique « Applications will open soon » (P) | À surveiller : Intuition est une L3 Arbitrum Orbit, ce qui pourrait compter (NV). [Lien](https://arbitrum.foundation/grants) |
| Olas Accelerator | Fermé, et exige une entité juridique, une équipe et un financement extérieur (P) | Non |
| Protocol Labs, Filecoin | Page en erreur (429), non vérifié | Hors sujet, écarté |
| Hackathon NEAR IA (250 k$) | Clôture annoncée le 14 nov. 2026 (S seulement), exige de construire sur NEAR | Non |

### 1.9 Hackathons et prix

ETHGlobal ne liste qu'un événement entre novembre 2026 et avril 2027 : **ETHGlobal Cannes, du 14 au
16 avril 2027**, en présentiel (P). Prix des sponsors pas encore publiés. ETHOnline 2026 a eu des prix
liés à ERC-8004 (S). Cannes tombe pendant EthCC : un prix est une petite somme sans capital, et une
vitrine. [ethglobal.com/events](https://ethglobal.com/events), lu le 10 nov. 2026.

### 1.10 Pour mémoire : Alliance DAO (capital)

Cohorte ALL19 : admissions régulières jusqu'au 18 novembre, début le 11 janvier (P ; l'année n'est pas
écrite, 2026 et 2027 presque certainement). 400 k$ en SAFE à 4 M$ post money, avec lettre jetons 1:1,
plus 400 k$ de suivi (P), soit environ 10 % pour les premiers 400 k$. **C'est une levée** : elle tombe
sous la règle « pas de demande avant avril 2027 » de `02-investor-list.md`. [alliance.xyz/apply](https://alliance.xyz/apply).

---

## 2. Financements publics français

### 2.1 Bourse French Tech (BFT), Bpifrance

| | |
| --- | --- |
| Qui | Bpifrance, direction régionale (Marseille) |
| Montant | **30 k€ au plus**, dans la limite de 70 % des dépenses éligibles (S, plusieurs sources de septembre et octobre 2026). Certaines sources parlent de 50 k€ « depuis janvier 2025 » sans citer Bpifrance : **NV, retenir 30 k€** |
| Forme | Subvention, en deux versements : à la signature, puis le solde après le rapport de fin de programme (S) |
| Capital | Non |
| Éligibilité | Entreprise immatriculée en France depuis **moins d'un an**, moins de 50 personnes (S). **Forme juridique : contradictoire.** Une fiche résumée attribuée à Bpifrance dit les personnes physiques et EI éligibles si une structure d'accompagnement les soutient ; un cabinet dit « accordée à une entreprise, pas à une personne physique » ; un autre guide dit la société immatriculée avant le premier versement. **Lecture prudente : une société au plus tard à la signature.** À confirmer par téléphone |
| Fonds propres | Au moins 30 % du programme à ta charge. Pas de seuil chiffré publié ; apport, love money ou **prêt d'honneur** cités comme suffisants (S) |
| Dépenses | Études de faisabilité, tests d'usage, design, temps interne documenté des fondateurs. **Rien de ce qui est engagé avant le dépôt** (S) |
| État | Ouvert en continu (S) |
| Dossier | Rendez-vous avec un chargé d'affaires, puis dépôt sur Mon Bpifrance : programme de dépenses avec devis, plan de financement, plan de trésorerie (S) |
| Délai | Aucun délai garanti publié (S) |
| Adéquation | Bonne sur le montant et l'objet (faisabilité d'un produit innovant). Contraintes : la société, l'âge, et 30 % à financer soi même |
| Sources | [Infogreffe Mes Aides Publiques, mis à jour 17/09/2026](https://mesaidespubliques.infogreffe.fr/aides/bourse-french-tech), [Hayot Expertise, 25/09/2026](https://hayot-expertise.fr/blog/bourse-french-tech-bpifrance-conditions), [Talas Partners, 20/10/2026](https://www.talaspartners.fr/bourse-french-tech-bpifrance/). Page Bpifrance inaccessible (403) |

### 2.2 Bourse French Tech Émergence

Jusqu'à 90 k€, 50 % des dépenses (70 % pour une entreprise de moins d'un an), 12 à 18 mois, entreprise
de moins d'un an, **projet deeptech** avec lien à la recherche et rupture technologique (S, les-aides.fr,
mis à jour le 11/08/2026). **ARP ne remplit probablement pas le critère deeptech** : logiciel sur un
protocole public existant, sans laboratoire. Seul Bpifrance tranche ; à poser lors de l'appel.
[Fiche](https://les-aides.fr/aide/VCEvIJwSwWyI4y8/bpifrance/bourse-french-tech-emergence.html).

### 2.3 Prêt d'amorçage Bpifrance

Prêt de 50 à 100 k€ (jusqu'à 300 k€ avec garantie régionale), 8 ans dont 3 de différé, plafonné aux
fonds propres et quasi-fonds propres ; PME innovante de moins de 5 ans **ayant déjà reçu une aide à
l'innovation** (S, Bpifrance Création, novembre 2025). **Hors de portée maintenant** : société, fonds
propres, et une BFT d'abord. Le prêt d'amorçage investissement suppose une levée d'au moins 200 k€.
[Fiche](https://bpifrance-creation.fr/encyclopedie/financements/lemprunt/pret-damorcage-bpifrance).

### 2.4 Aide pour projet d'innovation, appel à projets Bpifrance et Région Sud

75 à 200 k€ (faisabilité) ou 75 à 500 k€ (développement), un tiers subvention et deux tiers avance
remboursable, assiette minimale de 150 k€, société inscrite au RCS, fonds propres au moins égaux à
l'aide (S). Clôture annoncée le 30 septembre 2026 : **fermé**. Trop gros pour ce besoin.
[Fiche](https://les-aides.fr/aide/OYM_3w/bpifrance/appel-a-projets-d-innovation-en-provence-alpes-cote-d-azur.html),
mise à jour le 05/01/2026. Aucune fiche nationale à jour de l'« Aide pour projet d'innovation »
générique n'a été trouvée (NV).

### 2.5 French Tech Tremplin, remplacé par French Tech Nova

- **Tremplin est terminé.** Sa 5e et dernière promotion a été présentée en juin 2026 ; arrêt pour
  raisons budgétaires (S, Le Monde Informatique, Next).
- **French Tech Nova** (Mission French Tech, DGE) : six mois d'accompagnement, **pas d'argent**.
  Critères du règlement (P, 30 juillet 2026) : personne morale ; **« Les micro-entrepreneurs,
  entrepreneurs individuels […] ne peuvent pas candidater »** ; au moins un an d'existence au
  1er janvier 2026 ; deux critères de maturité sur trois (dont un chiffre d'affaires 2025 supérieur à
  50 k€) ; au moins un critère de parcours sous-représenté. Première promotion close le 30 sept. 2026,
  programme de novembre 2026 à avril 2027. Prochaine promotion : NV.
- **Adéquation : non éligible.**
- Sources : [FAQ](https://lafrenchtech.gouv.fr/app/uploads/2026/07/Foire-aux-questions.pdf),
  [règlement](https://lafrenchtech.gouv.fr/app/uploads/2026/07/Reglement-de-lappel-a-candidature.pdf).

### 2.6 France Travail et Urssaf : ACRE, ARCE

- **ACRE** (P, service-public, vérifié le 01/07/2026) : exonération partielle de cotisations au
  **début** d'activité, pour des catégories listées (bénéficiaire de l'ARE, du RSA, moins de 26 ans,
  etc.), et pas d'ACRE dans les 3 années précédentes. Depuis 2026 elle se demande dans les 60 jours
  du début. **Ta micro-entreprise déjà lancée n'y a plus droit.** Une SASU créée plus tard pourrait y
  ouvrir droit seulement si tu n'as pas eu l'ACRE depuis 3 ans et entres dans une catégorie ; le cas
  « micro puis SASU » n'est pas traité par la page (NV).
  [F11677](https://entreprendre.service-public.gouv.fr/vosdroits/F11677).
- **ARCE** (P, vérifié le 13/08/2026) : 60 % des droits ARE restants, moins 3 %, en deux versements à
  six mois d'écart, **seulement si tu es bénéficiaire de l'ARE** au moment de créer. Sans droits ARE
  ouverts, sans objet. [F15252](https://entreprendre.service-public.gouv.fr/vosdroits/F15252).
- **À fournir : as tu des droits ARE ouverts ?** C'est la seule façon pour ces dispositifs de compter.

### 2.7 i-Lab, i-Nov, i-PhD

i-Lab exige une technologie issue de la recherche publique ; i-Nov vise des projets de R&D de 600 k€ à
5 M€ ; i-PhD les doctorants. Édition 2026 d'i-Lab close le 3 février 2026 ; un appel 2027 ouvrant fin
novembre 2026 est une déduction des années passées, NV. **Aucun ne correspond.**

### 2.8 JEI, CII, CIR (pour mémoire)

Tous supposent une société qui paie de la R&D : JEI à au moins 20 % de dépenses de R&D (S) ; CII à
20 % sur 400 k€ de dépenses au plus, jusqu'au 31/12/2027 (P,
[F35494](https://entreprendre.service-public.gouv.fr/vosdroits/F35494)). Remboursement l'année suivante.
**Pas utilisables en micro-entreprise.**

---

## 3. Région Sud, Métropole Aix-Marseille et prêts d'honneur

### 3.1 Région Sud

La Région ne verse **aucune subvention directe aux créateurs** : elle finance des réseaux partenaires
(Initiative Sud, France Active, ADIE, BGE) (P,
[Créer mon entreprise](https://entreprises.maregionsud.fr/creation-reprise/creer-mon-entreprise)). Le plan
« Région Sud, Terre d'IA » (page mise à jour le 2 nov. 2026) annonce un « guichet dédié » aux entreprises
de l'IA et un « fonds d'excellence IA », **sans montant ni date** (P,
[page](https://www.maregionsud.fr/ma-region/nos-engagements/region-sud-terre-dia)). SUD Accélérateur
(clôture le 26 février 2027) et Move2Digital visent des PME établies. Région Sud Investissement fait du
capital, pour des tickets bien supérieurs (S). Aucun appel IA ou blockchain pour une jeune entreprise
trouvé sur [la liste des aides](https://entreprises.maregionsud.fr/aides-et-appels-a-projet).
**À suivre : le guichet IA**, s'il ouvre en 2027.

### 3.2 Incubateur Belle de Mai (Marseille 3e)

| | |
| --- | --- |
| Qui | Incubateur Belle de Mai, Pôle Média, 37 rue Guibal |
| Ce qu'il donne | Accompagnement et **avances remboursables couvrant jusqu'à 40 000 € HT de prestations** (S). Pas d'argent versé librement ; pas de prise de capital mentionnée |
| Éligibilité | Projets numériques, TIC ou médias, innovants, avec un lien à la recherche publique **ou un plan de R&D**. **Projets pas encore immatriculés acceptés**, ou entreprises de moins d'un an sans chiffre d'affaires (S) |
| État | Formulaire en ligne, au fil de l'eau ; un chargé d'affaires répond sous 10 jours environ, puis un comité d'engagement (S) |
| Adéquation | **Bonne.** Seul incubateur local trouvé qui prend un projet logiciel avant la société. Il peut aussi servir de « structure d'accompagnement » pour la BFT (NV) |
| Source | [les-aides.fr, mis à jour le 30/06/2026](https://les-aides.fr/aide/QXdv3w/incubateur-belle-de-mai/accompagnement-et-financement-a-la-creation-d-entreprises-innovantes.html). Site belledemai.org inaccessible (403) |

### 3.3 Marseille Innovation : Innov Provence, Fonds by MI

Prêt d'honneur de 30 k€ à 0 %, sans garantie, sur 48 mois, plus un prêt Bpifrance de 15 k€,
hébergement en pépinière ; entreprises innovantes de **moins de 3 ans, déjà créées**, dans la Métropole
(S). Appels passés : jusqu'au 13 déc. 2024, puis du 5 mai au 20 juin 2025. **Aucun appel 2026 trouvé** ;
une décision métropolitaine du 28 avril 2026 dit que le fonds continue, sans date (P). Sélectif : 21
financés sur 427 candidatures en six appels (S). **À surveiller, après la création de la société.**
Sources : [FashionUnited, mai 2025](https://fashionunited.fr/actualite/business/innov-provence-un-pret-dhonneur-de-45-000-euros-pour-les-startups-innovantes-de-la-metropole/2025052738268),
[décision Métropole du 28/04/2026](https://deliberations.ampmetropole.fr/documents/metropole/deliberations/2026/04/28/DECISION/161414.pdf).

### 3.4 Autres structures locales

| Structure | Constat | Adéquation |
| --- | --- | --- |
| Impulse (universités Aix-Marseille et Avignon) | Incubateur deeptech, surtout des essaimages de laboratoires ; critères 2026 non trouvés | Faible |
| Accélérateur M | Formations au pitch payantes et programmes sur mesure ; aucun appel ouvert | Faible |
| ZEBOX (CMA CGM) | Startup Awards clos le 7 août 2026, TRL ≥ 5, maritime et logistique | Faible |
| The Camp (Aix) | Campus IA, aucun programme startup 2026 trouvé | NV |
| Village by CA Provence Côte d'Azur | 33e appel clos le 1er juin 2026, à Sophia Antipolis | Faible |
| French Tech Aix-Marseille | Association : French Tech Central (rendez-vous avec les financeurs publics), dossier unique de financement bancaire, adhésion startup dès 100 € (P, [site](https://lafrenchtech-aixmarseille.fr/)) | **Utile** pour rencontrer Bpifrance et les financeurs, pas pour l'argent |
| Provence Angels | Business angels, ticket minimum 5 k€ selon son président (S) | Capital : hors du périmètre avant avril 2027 |

Non vérifiés : incubateur Kedge, Station F, EuroQuity, Initiative Pays d'Aubagne.

### 3.5 Prêts d'honneur

Un prêt d'honneur est un **prêt personnel au fondateur**, à 0 %, sans garantie, qu'il apporte ensuite à
son entreprise. Il se rembourse. Il sert surtout de **fonds propres** pour déclencher la BFT ou un prêt
bancaire.

| Réseau | Montant | Éligibilité | État | Adéquation | Source |
| --- | --- | --- | --- | --- | --- |
| **AMPA** (Aix-Marseille-Provence Amorçage, Pays d'Aix Développement) | Jusqu'à 50 k€ à 0 % (une autre source dit 40 k€) | **Futurs** créateurs d'un projet technologique et innovant dans la Métropole ; études, prototypes, brevets | Toute l'année, formulaire en ligne | **Bonne** : vise l'amorçage avant création | [les-aides.fr, 17/11/2025](https://les-aides.fr/aide/OSlPIJwXDAwOFQ/pays-d-aix-developpement-pad/aix-marseille-provence-amorcage.html) (S) |
| **Initiative Sud** (plateforme Initiative France des Bouches-du-Rhône, Marseille 1er) | 1 000 à 15 000 € à 0 % selon la Région | Création, reprise ou développement récent | Continu | Bonne, petit montant ; micro-entreprise non exclue mais non confirmée | [Région Sud](https://entreprises.maregionsud.fr/creation-reprise/creer-mon-entreprise) (P), [carte Initiative](https://www.initiative-sud.com/map.php) |
| Initiative Marseille Métropole (ancienne plateforme) | Jusqu'à 4 000 € (création), 36 mois | Projets de moins de 12 mois | Fiche de 2022, peut être périmée | À vérifier : la carte n'affiche plus qu'Initiative Sud | [les-aides.fr, 2022](https://les-aides.fr/aide/IwR_3w/initiative-marseille-metropole-imm/pret-d-honneur-initiative-marseille-metropole.html) (S) |
| Initiative Pays d'Aix | 3 000 à 30 000 € selon les sources | Pays d'Aix ; souvent couplé à un prêt bancaire | NV pour 2026 | Selon ta commune | S |
| **Bpifrance Prêt d'honneur Création-Reprise** | 1 à 80 k€ à 0 %, 1 à 7 ans | **Micro-entreprises et EI explicitement éligibles**, mais il faut déjà détenir un prêt d'honneur Initiative France ou Réseau Entreprendre ; prêts d'honneur au plus un tiers du financement total | Continu | Bonne, en complément | [les-aides.fr, 08/04/2026](https://les-aides.fr/aide/YGgPIJwSwWyI4y8/bpifrance/pret-d-honneur-creation-reprise.html) (S) |
| Réseau Entreprendre Provence | 15 à 50 k€, mentorat 2 à 3 ans | Associé majoritaire, entreprise de moins de 3 ans, **5 à 10 emplois créés en 3 ans**, 15 k€ d'apport | Continu | **Non** pour un projet solo | [Infogreffe, 31/08/2025](https://mesaidespubliques.infogreffe.fr/aides/programme-start-creation-innovation) (S) |
| France Active | 1 000 à 30 000 € | Projets à impact social ou environnemental | Continu | Faible | Région Sud (P) |

Délais de décision des réseaux : non publiés (comité de sélection après accompagnement).

---

## 4. Synthèse

| Programme | Montant | Capital | Micro-entreprise ? | Échéance | Adéquation |
| --- | --- | --- | --- | --- | --- |
| Subvention Intuition | non publié, en USD ou TRUST | non | oui, individu accepté | continu | **forte** |
| Base Builder Grant | 1 à 5 ETH | non | oui (W-8) | nomination, continu | moyenne |
| Incubateur Belle de Mai | jusqu'à 40 k€ HT de prestations en avances remboursables | non | oui, avant création | continu | **forte** |
| AMPA, prêt d'honneur | jusqu'à 50 k€ (ou 40 k€) | non, prêt personnel | oui, avant création | continu | **forte** |
| Initiative Sud, prêt d'honneur | 1 à 15 k€ | non, prêt personnel | probable, NV | continu | bonne |
| Bpifrance Prêt d'honneur Création-Reprise | 1 à 80 k€ | non, prêt personnel | oui | continu, après un autre prêt d'honneur | bonne |
| Bourse French Tech | 30 k€, 70 % des dépenses | non | **société prudente**, moins d'un an | continu | **forte, avec une SASU** |
| Innov Provence / Fonds by MI | 30 k€ + 15 k€ Bpifrance | non, prêt | non, société créée | aucun appel 2026 trouvé | à surveiller |
| ETHGlobal Cannes | prix non publiés | non | oui | 14 au 16 avril 2027 | bonne, vitrine |
| ESP, Arbitrum, Gitcoin, CDP | variable | non | variable | rien d'ouvert | à surveiller |
| Base Batches 005 | 100 k$ | **oui** | non | NV, fév. ou mars 2027 | faible, et c'est une levée |
| French Tech Nova, i-Lab, appel innovation PACA, Réseau Entreprendre, Optimism, Olas | | | non ou hors sujet | | **écartés** |

## Ce qui reste invérifiable

1. Toutes les conditions Bpifrance (pages en 403) : forme juridique de la BFT, plafond 30 ou 50 k€,
   critère deeptech de l'Émergence.
2. Les montants et délais de la subvention Intuition : aucun barème public, seulement des demandes.
3. Les dates de Base Batches 005, d'un GG26, d'un Optimism saison 10, d'une session CDP 2026.
4. L'éligibilité d'une micro-entreprise chez Initiative Sud, et les montants 2026 d'Initiative Pays d'Aix.
5. L'appel 2026 ou 2027 d'Innov Provence et du Fonds by MI.
6. Le traitement fiscal et social d'une subvention en crypto pour une micro-entreprise.
