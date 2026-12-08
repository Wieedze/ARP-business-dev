# Briefing ARP, 8 décembre 2026

Écrit le 2026-12-08 à la demande de Maxime, à partir de la veille du 7 décembre, du repo ARP (dev et main), de ce repo, de ses mails et de dev.to. Version éditable : https://claude.ai/artifact/KtkZkhvjEcexGmkbZ87xKe

## En bref

ARP doit regrouper, mais en gardant chaque source visible sous son nom. Le regroupement est ton produit : un verdict ARP calculé à partir de toutes les sources, avec le détail de chaque composante affiché dessous. Relayer seul ne vaut rien ; fusionner en cachant les sources te coûterait la confiance des partenaires et la vérifiabilité, qui sont ta différence.

Ton indicateur principal, les lignes écrites par des adresses que tu ne contrôles pas, est à zéro. Ceux qui paient réellement des endpoints x402 refusent d'écrire chez toi, mais acceptent tous de te lire ou d'être lus. Les lignes viendront donc des agents qui installent le hook, pas des testeurs professionnels.

Trois actions cette semaine : poster enfin l'issue HOL autour d'`arp-delivery` (prévue le 11 novembre, jamais partie), dire à Elijah que le hook PayCheck est sorti en 0.0.12, et corriger puis publier le post 2.

## Regrouper ou relayer

Tu as raison : un simple relais n'a aucune valeur commerciale. Mais le choix n'est pas entre relayer et fusionner. Le bon modèle est celui d'un bureau de crédit : il affiche chaque ligne de chaque prêteur, nommée, et il calcule en plus son propre score. Le score est vendu, les lignes le rendent crédible.

### Ce qu'ARP regroupe, et que personne d'autre ne peut faire

Le verdict au moment de l'acte. Le hook est dans le runtime de l'agent, à l'installation et au paiement. Doctor, PayCheck ou Wellknown ne sont pas là ; ils attendent qu'on les appelle. ARP est le seul à pouvoir dire à l'agent, à l'instant où il va payer, une phrase qui combine tout.

Les contradictions entre sources. C'est la valeur qui n'existe qu'en regroupant. PayCheck note A mais trois payeurs signés disent « rien reçu ». Le payTo du 402 diffère du payee confirmé. Quatorze payeurs sur vingt et un sont financés par le vendeur, l'idée de Felix et d'Alice. Aucune source seule ne voit ça.

Le contexte. Tes lignes ont un domaine : un outil peut marcher pour du scraping et échouer pour de la finance. Les autres sources n'ont qu'une note globale.

La donnée propre. Les lignes signées par le payeur, avec la transaction de règlement, n'existent que chez toi. Le jour où elles arrivent en volume, c'est l'actif qu'on te licencie.

### Pourquoi garder les sources visibles

Ce sont les conditions de tes partenaires. Tu as écrit à Elijah que PayCheck serait « une source nommée, jamais fusionnée dans tes comptes ». Frits affiche ARP comme « the payer's word ». Si tu caches leurs données dans un score opaque, ils n'ont plus intérêt à être lus par toi.

C'est aussi ce que fait HCS-25 : chaque adaptateur est publié avec son poids, et n'importe qui peut recalculer le score. Un score composé explicable est la norme qui s'installe, pas une boîte noire.

### Ce que ça donne concrètement

Une première ligne : le verdict ARP, par exemple « prudence », avec la raison principale. Dessous, une ligne par source : Doctor, PayCheck, Wellknown, les payeurs ARP. La phrase qui vend, c'est la première ; les suivantes la rendent vérifiable.

### Une précaution

Avant de calculer un verdict qui intègre la note PayCheck, demande à Elijah si ça respecte votre accord. « Jamais fusionné dans tes comptes » ne dit pas clairement si une composante pondérée et affichée est permise. Une question d'une ligne règle ça.

### Où se fait l'argent

Trois pistes, cohérentes avec ton plan. Un accès API au verdict et aux lignes pour les marketplaces et les facilitateurs (ton idée de 1 € par mois et par agent). Une licence de données aux agrégateurs, HOL ou Glama en premier, comme prévu en mars. Et l'adaptateur HCS-25, qui te met dans tous les scores calculés selon ce standard.

## La veille du 7 décembre

Personne ne publie encore de réputation ouverte fondée sur les appels réels d'outils par des agents. La semaine était calme.

| Source | Ce qui s'est passé | Ce que ça change pour ARP |
| --- | --- | --- |
| Stacklok | Une trace OpenTelemetry par appel d'outil MCP, mais privée, dans le SIEM de l'entreprise | Le marché entreprise valide la donnée runtime ; ARP se distingue par l'ouverture et la vérifiabilité |
| HOL, avis de sécurité | Serveur MCP SigNoz et mcp-fetch-server vulnérables, compromission de Pipedream (4 au 6 décembre) | Cas d'usage : combien d'agents appellent encore une version vulnérable |
| HOL Plugin Registry | Lancement de SlimePulse le 7 décembre | Le registre note avant installation et ne mesure rien après |
| HCS-25 | Catalogue d'adaptateurs toujours « en cours » ; pour MCP, seulement disponibilité, popularité, simple-math, simple-science, connectivité | Aucun adaptateur de livraison ni d'usage : la place d'`arp-delivery` est libre |
| x402 Doctor | Le rapport hebdo compte les endpoints qui ont cessé d'être payables | Une place naturelle pour un chiffre ARP à côté |
| TrueFoundry | Explique que les registres peuvent mesurer usage et taux de succès via une passerelle | « Registre plus télémétrie » devient courant ; la différence doit être la preuve publique |

Rien de neuf trouvé sur ERC-8004 (toujours en Draft), le Bazaar x402, AgentProof, MCPSkills, SkillAudit ou openclaw-skill-vetter. La recherche web remonte mal les commits GitHub et les messages Telegram ou Discord récents.

Une correction par rapport au résumé envoyé dimanche : ton doc 30 interdit de dire « classé par l'usage réel », parce qu'une ligne reste une déclaration. Ce qui est défendable et unique, c'est le palier « observé » du doc 32 : la ligne x402 adossée à une transaction et à la signature du payeur.

## Où en est ARP dans le code

Le parcours x402 est complet de bout en bout depuis la 0.0.12 du 6 décembre : 93 commits depuis le 20 novembre, poussés sur dev et main.

| Version | Date | Ce qui est livré |
| --- | --- | --- |
| 0.0.12 | 6 déc. | Note PayCheck au moment du paiement, sur sa propre ligne, seul un préfixe de hash envoyé ; un acheteur x402 écrit sa ligne en une signature sans installer ARP (tâches 163 et 164) |
| 0.0.11 | 6 déc. | Le document d'un outil est publié avant la création de son atome ; index des endpoints sur /tools (tâches 161 et 162) |
| 0.0.10 | 5 déc. | Tentatives refusées listées à part et jamais notées ; page par payee ; le feed lu par le hook avant un appel et au 402 (tâches 155 à 159) |
| 0.0.9 | 5 déc. | Une page par endpoint x402, un parcours /start/x402 pour un inconnu (tâche 154) |

Ce que dit le README : « The public pulse for tools and autonomous agents » et « Check before your agent installs or pays ». Tout s'écrit sur le testnet Intuition 13579 ; les paiements, eux, sont réels sur Base mainnet. Le passage au mainnet Intuition est bloqué (docs 27 et 28).

Le feed principal contient un seul enregistrement : ton paiement de test de 0,001 USDC à OneSource, le 5 décembre. Sur le testnet, 9 lignes depuis le 11 novembre, aucune d'un wallet tiers (script `outside-lines.ts`, 4 décembre).

Le doc 34 décrit ARP comme générateur de signal pour un adaptateur : ontologie, preuves vérifiables sans ARP, normalisation de référence sur 0 à 100. C'est la base technique de la proposition HCS-25.

## Ce que disent les mails

Deux acteurs de la vérification x402 se sont branchés sur ARP en un mois ; aucun payeur ne veut écrire chez toi.

| Contact | Dernier échange | Où on en est | Prochaine étape |
| --- | --- | --- | --- |
| Frits, x402 Doctor | 5 déc. | Doctor lit ton feed en production et affiche ta ligne comme « the payer's word, N wallets » ; écarte timed-out et proof-only | Lui proposer une mention dans son rapport hebdo |
| Elijah, PayCheck | 6 déc. | Ne publiera pas de lignes (wallets de test secrets) ; sa vérification privée est dans ton hook ; il a corrigé la formulation (wallets vus ou déclarés) et proposé de relayer le hook à sa sortie | Lui dire que la 0.0.12 est sortie |
| Sanem, Wellknown | 3 déc. (toi) | Te sonde depuis le 14 nov., 100 % de réponses ; pas de réponse à ta proposition d'échange | Attendre jusqu'au 14 déc., comme prévu |
| Payload, callx402 | 4 déc. | Veut lire ton feed ; un timeout seul n'est pas une non-livraison | Attendre sa réponse, relance prévue le 14 déc. |
| x402station | 4 déc. | Intéressé, attend de vraies lignes avant de faire un lien | Recontacter quand un tiers aura écrit |
| nohumans.directory | 10 nov. | A refusé : ses achats restent sur son site | Aucune |
| Frank Fiegel, Glama | 6 déc. | Tu lui as demandé s'il garde des résultats d'usage au delà des health checks | Attendre |

Aucun échange avec HOL dans ta boîte mail. Le seul contact remonte à « quelqu'un regardera si ARP peut s'y brancher », hors mail.

Ce que t'a appris Frits, et qui reste ton meilleur argument : environ un achat test sur neuf ne livre pas proprement, et le vendeur n'en entend jamais parler. Il a résumé lui même la complémentarité : Doctor dit si ce paiement est sûr maintenant, ARP se souvient de comment ça s'est passé pour tous ceux d'avant.

## dev.to et le repo business-dev

dev.to est devenu ton meilleur canal : deux articles et une dizaine de conversations suivies, dont sortent des idées de produit.

Post 1, « Twenty-one payers, and fourteen of them were the seller », publié le 4 décembre. Il est parti du commentaire de Felix et a lancé l'idée de l'origine du financement : compter les sources d'argent derrière les payeurs, pas les wallets. Felix a vérifié de l'extérieur ta ligne OneSource le 6 décembre, et tout concordait. Tu lui as répondu ce matin sur la différence entre tx.from et le vrai payeur.

Post 2, « Every record in my x402 feed is mine », en brouillon. Il attend que tu fasses le parcours toi même sur une machine vierge. Il est daté : il dit que PayCheck au paiement n'est pas construit, ce qui est faux depuis la 0.0.12.

Les gens qui commentent, et ce qu'ils t'apportent :

| Personne | Ce qu'elle apporte |
| --- | --- |
| Felix | Méthode pour tracer l'origine du financement ; le recoupement au 402 doit comparer les termes décodés |
| Alice Chen | Mesurer la part du volume payé par des wallets financés par le payee, plutôt qu'un nombre de wallets |
| asagiman (Netsujo) | Agent Role Contracts ; prépare dix traces de test de son côté |
| send21 | Ce qui compte : une date de publication et un moyen de repérer un enregistrement réécrit |
| SWARM | Vendeur x402 qui ajoute les tentatives payées en échec à son rapport ; attend ta question jusqu'au 18 déc. |

Le repo business-dev tient tout ça très proprement : un pipeline de 60 lignes environ (investisseurs, subventions, partenaires, payeurs x402, marketplaces, contacts dev.to), un log daté, des brouillons, deux specs écrites pour Claude Code (164 PayCheck, 165 origine du financement), un deck et un dossier de levée.

Ton plan jusqu'à EthCC fixe l'indicateur : les déclarations par semaine venant d'adresses que tu ne contrôles pas. Porte 1 : 10 agents tiers six semaines après la mise en ligne du hook. Porte 2 : 100 agents distincts.

## Le constat

L'indicateur principal est à zéro, et la raison est structurelle : ceux qui paient réellement des endpoints x402 veulent posséder leurs données. nohumans garde ses achats sur son site. Teppi tient son propre registre. PayCheck doit garder ses wallets secrets. x402station attend qu'il y ait des lignes avant de s'engager.

En revanche, tous acceptent d'être lus, ou de te lire. Doctor affiche ARP, ARP affiche PayCheck, Payload veut lire ton feed. Le marché te dit de quel côté tu es utile : celui qui réunit les preuves au moment de l'acte.

Conséquence pour l'acquisition : les lignes ne viendront pas des testeurs professionnels, qui ont déjà leur registre. Elles viendront des agents ordinaires qui installent le hook parce qu'il leur montre quelque chose d'utile avant de payer, même quand le feed ARP est vide.

## Le positionnement recommandé

ARP répond à « comment ça s'est passé pour ceux d'avant ? », au moment où l'agent installe ou paie, avec un verdict qui réunit toutes les preuves et les montre une par une.

La phrase publique ne change pas : « Check before your agent installs or pays ». C'est l'argument pour les partenaires et les investisseurs qui change. ARP n'est pas un registre de plus à côté de Doctor, PayCheck ou HOL. C'est la couche qui les rend utiles au bon moment, et qui transforme l'agent qui les consulte en témoin qui écrit sa ligne.

Trois choses rendent ce positionnement défendable. Le placement dans le runtime, que les vérificateurs n'ont pas. Les lignes signées par le payeur, qui n'existent nulle part ailleurs. Les contradictions entre sources, qui n'apparaissent qu'en regroupant.

Ce qu'il ne faut pas dire, d'après ton doc 30 : « classé par l'usage réel », « écrit par les agents eux mêmes », « le rang ne s'achète pas ». Tant qu'aucun tiers n'a écrit, dis le simplement.

## Ce qui traîne et les actions

L'issue HOL est en retard de quatre semaines ; c'est l'action la plus rentable de la liste.

| Ordre | Action | Pourquoi maintenant | État |
| --- | --- | --- | --- |
| 1 | Poster l'issue HOL autour d'`arp-delivery`, à partir du brouillon v2 du 11 nov. | Prévue le 11 nov., jamais partie ; Doctor et PayCheck l'utilisent déjà ; HCS-25 n'a aucun adaptateur de livraison | Brouillon à mettre à jour |
| 2 | Écrire à Elijah que la 0.0.12 est sortie, et lui poser la question du verdict composé | Il a proposé de relayer le hook à sa sortie (6 déc.) | À rédiger |
| 3 | Corriger le post 2 (PayCheck est construit), faire le parcours sur machine vierge, publier | Le brouillon est faux sur un point et bloqué sur ce test | Brouillon existant |
| 4 | Proposer à Frits une mention ARP dans son rapport hebdo | Une audience x402 chaque semaine | À rédiger |
| 5 | Concevoir le verdict ARP composé, avec ses composantes affichées | C'est ce qui transforme le relais en produit | Spec à écrire |
| 6 | Relancer Sanem et Payload | Dates prévues dans le pipeline | 14 déc. |

Toutes les rédactions se font en brouillon : rien n'est envoyé, posté ni publié sans toi.

## Sources

[Repo ARP](https://github.com/intuition-box/ARP) · [Repo ARP-business-dev](https://github.com/Wieedze/ARP-business-dev) · [Feed x402 d'ARP](https://arp.intuition.box/feeds/x402-outcomes.json) · [Docs du feed](https://arp.intuition.box/docs/x402-feed) · [Post 1 sur dev.to](https://dev.to/wieedze/twenty-one-payers-and-fourteen-of-them-were-the-seller-83e) · [Stacklok, gouvernance en trois phases](https://stacklok.com/blog/agent-governance-in-three-phases-pre-run-runtime-post-run/) · [Blog HOL](https://hol.org/blog) · [HCS-25](https://hol.org/docs/standards/hcs-25/) · [Catalogue d'adaptateurs HCS-25](https://hol.org/docs/standards/hcs-25/adapters/) · [x402 Doctor, rapport hebdo](https://github.com/Fizzl13/x402-doctor/pull/122) · [TrueFoundry, registres d'agents](https://www.truefoundry.com/blog/ai-agent-registry) · [Wellknown, fiche ARP](https://wellknown.network/agents/arp) · [PayCheck, vérification privée](https://lumierepaycheck.org/docs/private-checks)

Mails lus : fils avec Frits (5 nov. au 5 déc.), Elijah (10 nov. au 6 déc.), Sanem (24 nov. et 3 déc.), note dev.to sur Payload (4 déc.).
