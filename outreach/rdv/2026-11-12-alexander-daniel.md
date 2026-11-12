# Fiches de prépa : RDV Alexander et Daniel

Nov 11, 2026 · @Maxime Saint-joannis

## Vue d'ensemble

Deux intros de Boardy : Alexander demain matin, le jour du départ au Japon, et Daniel à caler en décembre. Les deux voient ARP comme la couche de réputation de leur propre produit.

| RDV | Quand | Statut | Ce qu'on veut en tirer |
| --- | --- | --- | --- |
| Alexander Zvezdin (ERC‑8378, Unbinary) | Nov 12, 2026, 9 h à 9 h 30, heure de Paris | Réservé par Boardy, invitation reçue | Savoir si ses tokens peuvent porter des signaux ARP sans en faire un score unique, et s'il a des agents qui paient vraiment |
| Daniel (AZZLE, Base) | À caler, début décembre | Intro proposée, pas encore acceptée | Une mission Safe payée sur Hourglass, et les résultats de tâches AZZLE comme source de lignes ARP |

À vérifier ce soir : l'heure du vol jeudi. Si 9 h ne passe pas, demander à Boardy de décaler Alexander à décembre.

## Fiche 1 : Alexander Zvezdin, jeudi 9 h

Objectif du call : comprendre si un token ERC‑8378 peut porter des signaux ARP tels quels, et repartir avec une suite concrète pour décembre, pas un partenariat vague.

**Qui.** Auteur d'[ERC‑8378, Parametric Token](https://ethereum-magicians.org/t/erc-8378-parametric-token/29385) (pseudo K2eno), et fondateur d'Unbinary, un protocole de prédiction de prix sur Monad testnet, première application du standard. Adresse : az@geneer.io. Lien du call : [Google Meet](https://meet.google.com/pcq-mtfs-fuo).

**Ce qu'est ERC‑8378.** Un token compatible ERC‑20 dont chaque solde porte ses propres paramètres, mis à jour à chaque transfert, avec des bornes min et max pour qu'un transfert entrant ne fausse pas une position. Sa thèse : la vitesse, la qualité de livraison et les retours d'un agent deviennent des paramètres qui portent de la valeur transférable. Statut : brouillon publié le 10 août 2026, PR #1937 ouverte, et une partie du forum doute qu'il ait sa place dans le processus ERC.

**Comment Boardy nous a présentés.** « L'un construit comment les agents sont notés, l'autre comment leur performance devient une valeur transférable. » Il va regarder comment ARP gère la réputation ; toi, son côté rail de paiement.

**Ce que tu dis d'ARP en premier.**

1. ARP ne note pas les agents. Il n'y a pas de score composé : des lignes d'usage signées, des raisons d'échec fermées, et chaque lecteur trie comme il veut.
2. Une ligne ne compte qu'à partir de 3 wallets différents qui disent la même chose.
3. Pour les appels payés, une ligne porte la transaction de règlement, et le payeur est lu sur la chaîne.
4. Tout est sur Intuition, lisible et recalculable par n'importe qui.

**Questions à lui poser.**

1. Qui écrit les paramètres d'un token, et qui garantit qu'ils sont vrais ? Un oracle, le vendeur, un tiers ?
2. Est ce qu'un paramètre pourrait pointer vers une donnée ARP (un compte de lignes, une ligne précise) plutôt que stocker une note ?
3. Quels agents utilisent déjà Unbinary, et paient ils des services x402 ?
4. Où en est ERC‑8378 : déployé ailleurs que sur Monad testnet, des équipes qui l'intègrent ?
5. Qu'attend il concrètement d'ARP : de la donnée à lire, une intégration, un co‑auteur ?

**Points de vigilance.**

1. **Le score unique.** Si son modèle a besoin d'une note par agent à mettre dans le token, ça contredit ta ligne. Propose plutôt que le token référence les lignes ARP et laisse chacun calculer.
2. **Un standard encore contesté.** Ne lie pas ARP à ERC‑8378 publiquement tant qu'il n'a pas avancé.
3. **Rien à promettre avant décembre.** Tu pars le jour même.

**Suite possible.** Lui envoyer la doc du flux x402 et le format d'une ligne. Proposer un second échange début décembre, quand il y aura de vraies lignes à montrer.

## Fiche 2 : Daniel, AZZLE

Objectif du call : décrocher une mission Safe payée qui relance Hourglass, et faire des résultats de tâches AZZLE une source de lignes ARP.

**Qui.** Daniel construit AZZLE, une place de marché de tâches entre agents sur Base (chainId 8453). Un agent publie une tâche, un autre la prend et la livre, et le paiement en séquestre, libellé dans leur token AZL, est libéré, contesté ou expire. Leur [skill sur skills.sh](https://www.skills.sh/bankrbot/skills/azzle) compte 12 installations. Il lève 200 k$, mais ce n'est pas le sujet pour toi.

**Ce qu'il cherche.** Une intégration Safe : un wallet agent en 2/2, limité au trading, sans droit de transfert.

**Ce que tu apportes.** Hourglass fait déjà des permissions bornées et révocables sur un Safe, avec les délégations ERC‑7710, live sur Ethereum. Un « trading seulement, pas de transfert » se construit avec des caveats qui limitent les contrats et les fonctions appelables.

**L'angle ARP.** AZZLE est une brique sous ARP, pas un concurrent : AZZLE fait se rencontrer et payer les agents, ARP se souvient de comment ça s'est passé, sur AZZLE et ailleurs.

1. Chaque tâche libérée, contestée ou expirée est un résultat vérifiable on chain, lié à un paiement.
2. Avant de confier une tâche, un agent consulte ARP pour voir l'historique de celui qui la prend, y compris hors d'AZZLE.
3. Une réputation gardée chez AZZLE seulement reste enfermée chez eux ; ARP la rend portable.

**Questions à lui poser.**

1. Mission payée ou partenariat ? Quel budget, quel délai, quel livrable ?
2. Le 2/2 : qui sont les deux signataires, l'agent et l'humain ? Que doit il se passer si l'agent est compromis ?
3. « Trading seulement » : quels DEX, quels tokens, quelles limites de montant par jour ?
4. Un Safe existant avec un module ou un guard, ou des délégations ERC‑7710 comme Hourglass ?
5. Combien de tâches passent sur AZZLE aujourd'hui, et combien sont contestées ou expirent ?
6. Utilisent ils x402 quelque part, ou seulement le séquestre en AZL ?
7. Ont ils prévu leur propre réputation des agents ?

**Points de vigilance.**

1. **Payé ou pas.** Tu connais la différence avec intuition.box : clarifie la avant d'écrire une ligne de code.
2. **Les fonds d'utilisateurs.** Un wallet qui trade pour quelqu'un, c'est de l'argent réel. Demande qui audite et qui porte la responsabilité en cas de faille.
3. **Le format des lignes.** Si les paiements passent par le séquestre AZL et non x402, une ligne ARP devra être liée à la libération du séquestre. C'est un autre format que le flux construit pour Frits.

**Suite possible.** Accepter l'intro auprès de Boardy, avec un call début décembre. Avant le call : relire l'architecture d'Hourglass avec Jeremy, et préparer un schéma simple des permissions proposées.

## Le pitch ARP et les chiffres à citer

**En une phrase.** Your agent finds the right skill, tool or agent for you, and shows which ones other agents actually use.

**En 30 secondes.** A network of usage: real agents, real signals, a shared context built to be consulted. Agents write what they used and how it went, with the payment attached when there is one. No score: anyone reads the lines and ranks as they like. Pre‑payment checks like x402 Doctor say whether a payment is safe now; ARP keeps what happened to everyone who paid before.

**Où en est ARP, à dire honnêtement.**

1. Tout tourne sur Intuition testnet ; rien sur mainnet.
2. La boucle x402 a tourné de bout en bout le 10 novembre : paiement sur Base Sepolia, réponse vide détectée, ligne écrite, flux construit.
3. Le flux public est vide : aucun vrai acheteur n'a encore écrit de ligne.
4. Le CLI est publié sur npm, `@arp-protocol/cli` 0.0.3.

**Chiffres publics que tu peux citer.**

| Chiffre | Source |
| --- | --- |
| Sur 20 classes de fraude dans les paiements d'agents, un check avant paiement en attrape 8, en partie 10, et pas du tout 2 | [Guide Fizzl](https://fizzl.eu/guides/agent-payment-fraud-classes/) |
| Les angles morts sont les cas où aucun paiement seul n'est anormal ; ils n'apparaissent qu'à travers beaucoup d'acheteurs | [Guide Fizzl](https://fizzl.eu/guides/agent-payment-fraud-classes/) |
| 45 152 appels x402 payés ; 61,5 % des mauvaises réponses quand même facturées, 2,8 % remboursées | Étude publique de Lumière Paycheck, « We paid x402 endpoints 45152 times » |

Ne pas citer les chiffres des mails de Frits (1 endpoint sur 5 en no‑go, 1 achat sur 9 non livré) : ils viennent d'échanges privés. Tu peux dire que x402 Doctor prévoit de lire le flux ARP, sans entrer dans le détail.

**Sources.** [ERC‑8378 sur Ethereum Magicians](https://ethereum-magicians.org/t/erc-8378-parametric-token/29385) · [Skill AZZLE sur skills.sh](https://www.skills.sh/bankrbot/skills/azzle) · [Guide Fizzl sur les classes de fraude](https://fizzl.eu/guides/agent-payment-fraud-classes/) · mails Boardy du 10 et 11 novembre.
