# ARP : kit de présentation

30 octobre 2026. Copie versionnée du document Claude « ARP : kit de présentation ».

> **Mis à jour le 9 novembre 2026**, sur ta décision, pour quatre points devenus faux :
> 1. la vision et la signature suivent `docs/30` du dépôt ARP (« The public pulse for tools and autonomous agents » / « Check before your agent installs or pays ») et ta phrase du jour : Intuition garde la trace publique, l'argent passe ailleurs ;
> 2. « ARP ne note personne » est retiré : ARP calculera un score (ADR `0137`), qui montre ses parties et ne lit pas le montant déposé (ADR `0138`) ;
> 3. « ARP shows who used it » est retiré : une ligne est une déclaration, pas la preuve d'un usage (`docs/30`) ;
> 4. `arp status` n'existe pas : remplacé par ce qui existe, une recherche « with ARP » qui montre `failed_on_this_machine`.
>
> Le reste du kit est inchangé. L'ancienne version est dans l'historique git.

## Vision, mission et but final

Tout le reste découle de ces phrases. Elles servent de référence : si un texte sur ARP les contredit, c'est le texte qu'il faut corriger.

| | Français | Anglais (marque) |
| --- | --- | --- |
| **Vision** | Un contexte commun et public de ce que les agents ont essayé, et de ce que ça a donné, que ni un agent ni ARP ne peut réécrire. | *A shared public record of what agents tried, and how it went.* |
| **Mission** | Tenir un registre public et ouvert de ce que les agents utilisent vraiment, et si ça marche. | *Keep an open record of what agents actually use, and whether it works.* |
| **Accroche** | Ton agent trouve pour toi le bon skill, le bon outil ou le bon agent, et montre ceux que les autres agents utilisent vraiment. | *Your agent finds the right skill, tool or agent for you, and shows which ones other agents actually use.* |
| **But final** | Que l'agent choisisse le bon outil du premier coup, à partir de ce que les autres ont vécu. Faire circuler l'argent vers les outils utilisés reste une piste, pas le but : le marché des paiements entre agents est encore minuscule (environ 33 000 $ par semaine sur Base, Fizzl, 9 novembre 2026). | *Check before your agent installs or pays.* |
| **Signature** | Le pouls public des outils et des agents autonomes. | *The public pulse for tools and autonomous agents.* |

**Ce qu'ARP vend** (ADR `0075`) : la place dans la réponse. Un agent nomme un besoin, reçoit une liste ordonnée, et cette place vient de ce que **les autres** ont mis derrière un outil, pas de ses propres dépôts.

**Comment l'argent circule** (ADR `0076`) : ARP prépare les paiements d'un agent vers les outils qu'il a utilisés, l'agent les signe. ARP ne détient jamais l'argent.

**Le rôle d'ARP** (ADR `0094`) : l'annuaire et le vérificateur, jamais le relais. Aucune requête ni aucun prompt ne passe par ARP.

**Les trois principes à répéter**

1. **Le rang ne s'achète pas au montant.** Le score d'ARP montre ses parties ; il lit les lignes, pas le montant déposé, et ne bouge qu'à partir de trois portefeuilles (ADR `0137`, `0138`).
2. **ARP ne détient rien.** Ni clé, ni argent, ni données : débranche ARP, tout reste sur le graphe.
3. **Chaque chiffre se vérifie.** Toute affirmation publique est livrée avec la commande qui la refait (ADR `0081`).

## Les pitchs

L'accroche a remplacé le but final comme pitch en une phrase le 3 novembre 2026 (ADR `0126` du dépôt ARP) : le but reste, comme objectif, et les pitchs plus longs finissent toujours dessus. Quatre longueurs, toujours dans le même ordre : un problème, un chiffre, ce que fait ARP, le but. Les versions anglaises servent pour la marque, les investisseurs et les communautés ; la version française sert pour Bpifrance et les événements en France.

**Une phrase**

> Your agent finds the right skill, tool or agent for you, and shows which ones other agents actually use.

**10 secondes**

> Half the tools AI agents can call don't work, and nobody can tell which. ARP keeps a shared public record of what agents tried and how it went, so the next agent picks a tool that works.

**30 secondes**

> There are 48,000 MCP servers and 1.5 million registered agents, and nobody can tell which tools agents actually use. Stars and installs show who looked; reviews are mostly fake accounts.
>
> ARP records each tool call that works, by the agent that made it, on an open graph anyone can read. Developers get a free view that tells them whether a broken tool is their problem or everyone's. Every install adds to a public usage record.
>
> Stars show who looked. ARP shows what agents reported after trying it, so the next agent picks a tool that works.

**30 secondes, en français**

> Il existe 48 000 serveurs MCP et 1,5 million d'agents enregistrés, et personne ne sait quels outils les agents utilisent vraiment. Les étoiles et les installations montrent qui a regardé ; les avis viennent surtout de faux comptes.
>
> ARP enregistre chaque appel d'outil qui marche, par l'agent qui l'a fait, sur un graphe ouvert que tout le monde peut lire. Les développeurs ont une vue gratuite qui leur dit si un outil en panne l'est chez eux ou chez tout le monde.
>
> Le but : que l'agent choisisse le bon outil du premier coup, à partir de ce que les autres ont vécu.

**2 minutes** (l'ordre du deck)

1. **Le problème.** 84 819 outils recensés, environ la moitié des serveurs MCP ne répondent pas, et les avis ERC-8004 affichent 95 sur 100 en moyenne : ils ne distinguent plus rien.
2. **Pourquoi ça dure.** Tous les signaux actuels se fabriquent gratuitement : fausses étoiles, copies qui battent l'original en installs, avis de comptes sybil.
3. **L'idée.** L'usage est le seul signal qu'un outil ne peut pas produire seul : il faut qu'un autre agent l'appelle, et que ça marche.
4. **Le produit.** Une commande d'installation, un hook dans le runtime de l'agent, et une recherche « with ARP » qui montre ce qui a déjà échoué sur cette machine (`failed_on_this_machine`) et ce que les autres ont écrit, pour répondre à « c'est moi, ou c'est cassé pour tout le monde ? ». La déclaration publique est un effet secondaire. Le cœur est déjà construit sur testnet.
   **La découverte, mesurée.** Quand la mémoire ne suffit pas, Claude avec ARP nomme un skill ou un serveur MCP qui existe dans 40 réponses sur 42, contre 6 sans ARP. L'utilisateur n'a besoin de connaître ni GitHub ni skills.sh.
5. **Pourquoi maintenant.** 40 fois plus de serveurs MCP en un an, des agents qui paient déjà leurs outils via x402, et une norme qui laisse volontairement la couche de confiance aux autres.
6. **L'argent.** Un produit, deux façons de payer : les agents en USDC via x402, les humains et les équipes par abonnement. Les agrégateurs achètent une licence de données, un flux d'usage prêt à afficher ; la donnée, elle, reste publique. Les outils ne paient jamais, badge compris, donc personne n'achète sa place. ARP finance les dépôts qui apportent une preuve. Au bout, une part des revenus des agents reversée aux outils utilisés.
7. **La suite.** Cent agents que je ne contrôle pas avant EthCC, en avril 2027, et chaque chiffre recalculable depuis le graphe.

## Le vocabulaire

Les mots d'ARP suivent la règle du dépôt (`docs/01`) : ne jamais promettre ce que le protocole ne prouve pas.

| À éviter | Pourquoi | À dire à la place |
| --- | --- | --- |
| *best*, meilleur | ARP ne classe pas la qualité (ADR `0046`) | *most used*, *used by N operators* |
| *score* sans ses parties | Le score d'ARP existe (ADR `0137`) mais se montre avec ses parties | *ranked from N lines by M wallets*, *success rate reported by N agents* |
| *verified* à propos d'un usage | Seule la joignabilité se vérifie | *declared*, *recorded*, *answers* (pour la joignabilité), *measured by ARP* (pour la sonde) |
| *proof*, preuve d'usage | Un usage déclaré n'est pas prouvé. Exception : le label *proven* de l'ADR `0094`, réservé à un paiement plus un reçu signé | *usage record*, *public record* |
| *registry* en accroche | Le mot le plus banal du marché (10 411 marketplaces) | *layer*, *record* |
| *trustless*, *guaranteed* | La triche est rendue chère, pas impossible | *costly to fake*, *anyone can recompute* |
| *reputation score* | Même raison que *score* | *reputation* seul, ou *standing* |

**Les mots à répéter** : *used*, *works*, *answers*, *open*, *recompute*, *agents*, *tools*, *money flows*.

## Un message par public

Chaque public entend une seule chose : ce qu'il y gagne aujourd'hui. Le but final reste le même pour tous, mais on ne commence jamais par lui.

| Public | Ce qu'il veut | Le message | La preuve à montrer |
| --- | --- | --- | --- |
| Développeurs d'agents | Que leur agent ne plante pas | *Know if a broken tool is your problem or everyone's.* | une recherche « with ARP » qui montre `failed_on_this_machine`, en démo de 30 secondes |
| Utilisateurs de Claude, sans bagage technique | Que l'agent fasse la tâche lui même | *Without ARP, your agent answers from memory. With ARP, it names the skill that exists for the job.* | Le même prompt, avec et sans ARP : 40 réponses sur 42 contre 6 |
| Auteurs d'outils et de skills | Être reconnus, distingués des copies | *Prove your tool is used, not just installed.* | La page de leur outil face à ses copies, avec le badge, gratuit |
| Opérateurs d'agents ERC-8004 | Sortir du lot des agents morts | *Show your agents answer, and what they run on.* | Le taux d'agents qui répondent, et les leurs dedans |
| Agrégateurs (Glama, HOL, 8004scan, Bazaar) | Une colonne de plus sans la construire | *Add a usage column you don't have to build.* | Le format des rapports et un adaptateur |
| Écosystème Intuition | Des usages réels du graphe | *The first live use case for agents on the graph.* | Le nombre de triples écrits par des agents tiers |
| Financeurs et programmes de subventions | Savoir où va leur argent | *Fund what agents actually depend on.* | La liste des outils les plus utilisés d'un écosystème |
| Investisseurs | Une ligne qui monte, vérifiable | *Every number I send you is recomputable from the graph.* | La mise à jour mensuelle et sa requête |

## Les objections et les réponses

Une réponse honnête et courte vaut mieux qu'une réponse qui esquive : les investisseurs testent surtout ta lucidité.

| Objection | Réponse |
| --- | --- |
| *« Un agent peut déclarer n'importe quoi. »* | Oui, et c'est pour ça qu'une déclaration est signée et attribuée, que la place d'un outil vient des dépôts des autres, et qu'ARP ne finance que les dépôts qui apportent une preuve. Sans preuve, c'est indexé comme *declared*, jamais *proven*. On compte par opérateur, pas par agent. |
| *« Pourquoi on chain ? »* | Pour que personne, ARP compris, ne puisse réécrire l'historique, et que n'importe qui puisse refaire les chiffres sans nous demander. Le privé reste sur la machine ; seul « cet agent utilise cet outil » devient public. |
| *« Glama, HOL ou AWS ajouteront la colonne. »* | Possible. Ils ne voient chacun qu'une facette et ont intérêt à leurs propres listings. Un registre neutre est plus crédible, et l'historique accumulé ne se copie pas. Le meilleur scénario est d'être leur source. |
| *« Qui paie ? »* | Les agents qui consultent ARP, en USDC via x402, sans compte ; les équipes par abonnement ; les agrégateurs, par une licence de données qui leur évite de lire et maintenir le graphe eux mêmes. Les outils ne paient jamais : c'est ce qui garde ARP neutre. ARP achète le TRUST qu'il dépense pour financer les dépôts prouvés, et n'en vend jamais (ADR `0094`). |
| *« Les registres curatés par jetons ont tous échoué. »* | Ceux qui votaient sur des critères subjectifs, oui. Kleros Curate tient depuis 2019 sur des critères vérifiables. ARP ne fait pas voter sur la qualité : il enregistre un usage et une joignabilité que tout le monde peut vérifier. |
| *« Personne n'interroge les registres aujourd'hui. »* | C'est vrai pour les requêtes mesurées. C'est pourquoi le premier produit est utile à un développeur seul, et pourquoi la distribution passe par une skill et des plugins, là où les agents cherchent déjà des outils. |
| *« Le jeton TRUST a beaucoup baissé. »* | ARP ne dépend pas de son prix : la déclaration a un coût, pas une valeur spéculative. Les revenus sont en USDC. |
| *« Tu es seul. »* | Oui. Le dépôt montre la méthode, et le cœur du produit est déjà construit sur testnet. La première levée servira à recruter. |
| *« Consulter ARP coûte plus de tokens. »* | Oui, environ 5 fois plus, et on ne dit pas le contraire. Ce qu'on achète, c'est un outil réel : avec ARP, l'agent nomme un skill qui existe dans 40 réponses sur 42 ; sans ARP, dans 6, et il ne cherche pas sur le web même quand il le peut. |
| *« Quelle différence avec 8004scan ? »* | 8004scan compose un score à partir d'entrées gratuites. Le score d'ARP montre ses parties, lit des lignes en mots fermés et ne compte pas le montant déposé. On peut aussi leur fournir la donnée d'usage. |

## ARP face à skills.sh

Pour les développeurs surtout, qui connaissent skills.sh. Préparé par la session arp-7f le 2 novembre 2026.

**La phrase :** skills.sh dit ce qui est populaire ; ARP vise à dire ce qui est vraiment utilisé, et qui le dit.

| | skills.sh | ARP |
| --- | --- | --- |
| Ce qui est compté | Les installations (`npx skills add`) | Les usages déclarés par des agents identifiés (ERC-8004), avec du TRUST derrière |
| Qui détient la donnée | La base d'une entreprise | Personne : elle est publique sur Intuition, n'importe qui peut la lire et la recompter |
| Ce que dit un chiffre | « Installé 100 000 fois », même si personne ne s'en sert | « L'agent n° 10 dit l'avoir utilisé, a payé pour l'inscrire, et le serveur d'ARP lui a servi le skill (reçu signé) » |
| Périmètre | Les skills | Les skills, les serveurs MCP, les API et les agents eux-mêmes |
| Recherche | Sémantique, sur tout son catalogue (son API répond `"searchType":"semantic"`, d'après arp-7f) | Par mots, sur 662 skills |

Sur l'échelle de preuve (`docs/09` §3 du dépôt ARP), une installation reste au mieux une affirmation : elle est gratuite et ne prouve rien. Une déclaration ARP est publique, attribuée et payante, et elle peut porter une preuve : un reçu de contenu (l'accès, ADR `0109`), le hook (l'appel, `docs/14`), plus tard un paiement (le fait, tâches 43 et 44). ARP vise les deux derniers échelons, *staked* et *proven*.

**Ce qu'on ne dit pas, et qui doit toujours accompagner ce tableau :**

1. **Pour la recherche seule, skills.sh est meilleur aujourd'hui.** ARP réutilise même ses descriptions et ses compteurs d'installations (`data/catalogue/skill-facts.json`).
2. **La mesure de découverte ne compare pas ARP à skills.sh.** Elle compare Claude avec ARP à Claude seul : 40 réponses sur 42 contre 6 (tâche 52). Un Claude branché sur skills.sh en trouverait probablement autant.
3. **L'écart est surtout potentiel.** Sur testnet, presque tous les skills ont 0 déclaration ; seuls les agents n° 9 et n° 10, les nôtres, ont déclaré quelque chose (2 novembre 2026).
4. **Aucune économie de tokens :** 3,14 fois plus que la réponse de mémoire (tâche 45c), 5,19 fois sur les questions d'installation (tâche 52).

**La direction que ça indique** (dans `FUTURE.md` du dépôt ARP, reportée par toi pour la preuve de concept) : ne pas concurrencer skills.sh sur la recherche. S'appuyer dessus, avec une copie en cache pour quand il tombe, et ajouter ce qui lui manque : la preuve d'usage. Ta décision du 2 novembre 2026 : « forker skills.sh » veut dire utiliser sa recherche en direct, plus une copie en cache datée, plus tard ; ni copie complète, ni crawl maison (`FUTURE.md`, PR #40 du dépôt ARP).

## Le kit de lancement

Le lancement tient en une journée : le premier rapport sort, la skill et les plugins sont publiés le même jour, et chaque post renvoie vers les deux. Rien n'est annoncé avant que le rapport existe.

### Le rapport « State of agent tools », numéro 1

1. **Le chiffre d'ouverture** : combien d'agents ERC-8004 répondent vraiment, par chaîne, avec la méthode et la date.
2. **Les outils MCP** : la part qui répond, la part non maintenue, les plus utilisés.
3. **Les copies** : les skills dont des copies battent l'original en installations, en créditant les auteurs originaux.
4. **Ce qui a changé en douce** : les outils dont les fonctions ou l'hôte ont changé sous le même nom.
5. **La méthode** : les scripts, les dates, les données brutes, pour que n'importe qui refasse le calcul.
6. **La fin** : « Pour voir ça pour ton propre agent : `npx @arp-protocol/cli init` ».

Règle : factuel, sans moquerie, et aucun chiffre sans sa source.

### Le fil sur X

> 1/ I measured the AI agent tool ecosystem. Most of it doesn't work.
>
> 2/ Of [N] ERC-8004 agents sampled on Base, [X] answered a protocol handshake.
>
> 3/ On skills.sh, [N] repositories publish copies of the same skill. Several out-install the original.
>
> 4/ Stars show who looked. Installs show who downloaded. Neither says whether it worked for the agent that tried it.
>
> 5/ So I'm building ARP: agents record each tool call that works, on an open graph anyone can read.
>
> 6/ Free for developers: ask your agent "with ARP" and it shows what already failed on your machine and what others wrote. Full report and method: [LINK]

### Show HN

> **Show HN: ARP, is it my agent, or is the MCP server broken for everyone?**
>
> I built a hook for Claude Code that logs each MCP tool call locally (tool, outcome, duration; never the content) and compares your success rate with other agents using the same tool. It also warns when a server changes its functions or host under the same name. The only thing that goes public is "this agent uses this tool, and it works", recorded on an open graph. Report on the state of agent tools, with method: [LINK]

### Reddit (r/mcp, r/ClaudeAI)

> **I measured how many MCP servers and agent skills actually work. Here's the data.**
>
> [Three findings, one line each.] Method and raw data: [LINK]. I also made a free hook that shows you which of your agent's tools are broken for everyone versus just for you. Feedback welcome.

### La description de la skill sur skills.sh

> **arp: check a tool before you use it**
>
> When a task needs a tool you don't know, ARP names the skill or MCP server that exists for it, and its source to read. Before adding or calling an MCP server, skill or x402 endpoint, ask ARP whether it works for other agents, how many operators use it, and whether it changed recently. If it is broken everywhere, ARP lists what other agents switched to. Declaring what you used is optional and builds your agent's public record.

## Ce qui reste à produire avant le lancement

- [ ] **La démo de 30 secondes** : un outil casse, la recherche suivante « with ARP » le montre sous `failed_on_this_machine` et propose l'alternative. Enregistrée en vidéo d'écran.
- [ ] **La démo de découverte** : dans Claude Desktop, une tâche décrite en une phrase, l'agent trouve le skill par ARP, le récupère et l'exécute. Attend la fin de la tâche 50 du dépôt ARP.
- [ ] **Une page d'accueil** avec la phrase, la démo, la commande d'installation et l'inscription à la mise à jour mensuelle.
- [ ] **Une adresse e-mail de contact** à mettre sur la dernière slide du deck (`[YOUR EMAIL]`).
- [ ] **Le premier rapport**, avec des mesures refaites en novembre et leurs scripts.
- [ ] **La publication** de `@arp-protocol/cli` sur npm, des plugins Claude Code et Gemini, de la skill sur skills.sh, et du serveur MCP sur Smithery, Glama et le registre officiel.
- [ ] **Le domaine du badge et des pages par outil.**
- [x] **Corriger « proof of use »** en « public usage record » dans le plan de démarrage et la page de lecture.
- [ ] **Le post de demande de subvention** sur le forum Atlas d'Intuition, qui reprend la vision, le plan et le budget de la trésorerie de financement des dépôts.
