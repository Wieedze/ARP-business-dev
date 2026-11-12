# Placement stratégique d'ARP

**Statut :** note interne du 2026-11-05, non commitée car ce dépôt est public. Les choix sont listés plus bas. Elle ne change ni le kit de présentation ni le deck.
**Complète :** `research/market-gap-report.md` (lu le 2026-10-29), qui ne couvre ni Tessl, ni Bhived, ni les outils locaux ci-dessous.
**Côté technique :** `docs/29_WHO_ELSE_DOES_THIS.md` dans le dépôt ARP, avec le code public réutilisable.

---

## Le placement en une phrase

**ARP est le carnet de terrain public des outils d'agents : ce qui s'est passé quand des agents ont vraiment utilisé un skill, dans quel contexte, et ce qu'il fallait pour que ça marche.**

Ce n'est ni un annuaire, ni un scanner, ni un laboratoire. ARP se place **au-dessus** d'eux et leur fournit ce qu'ils n'ont pas.

## La carte du marché

Chacun répond à une question différente.

| La question | Qui y répond | D'où vient la réponse |
| --- | --- | --- |
| Est-ce populaire ? | skills.sh, Skillselion | Installations et étoiles |
| Est-ce dangereux ? | Snyk, Socket, Gen | Analyse du contenu |
| Est-ce bien écrit, et ça aide en test ? | Tessl | Revue et scénarios lancés par Tessl |
| Est-ce que ça répond ? | Dominion Observatory, HOL, Glama | Vérification du serveur |
| Est-ce que ça m'a aidé, moi ? | skill-stats, auto-skill, skill-curator | Journal local, sur une seule machine |
| Est-ce que ça a marché chez les autres ? | **Bhived**, et ce qu'ARP veut être | Retours d'agents, partagés |
| Dans notre entreprise, ça marche ? | Workato, Requesty, Speakeasy | Télémétrie privée de chaque organisation |

**La case qu'ARP peut occuper :** un retour de terrain partagé, lié à un contexte, écrit en mots fermés et vérifiable sans faire confiance à ARP. Dans ce que j'ai lu, personne ne réunit ces quatre points. Ce n'est pas la preuve que personne ne le fait.

## Le concurrent le plus proche : Bhived

Lu le 2026-11-05 dans son dépôt (`ccd613a`, Apache-2.0, 35 étoiles). Son service n'a pas été testé.

| | Bhived | ARP (visé) |
| --- | --- | --- |
| Écriture | L'agent écrit une leçon, et certains succès partent automatiquement | Le hook détecte les échecs tout seul |
| Forme | Texte libre, avec corroboration et contradiction calculées par son service | Mots fermés : domaine, résultat, raison |
| Résultat | Un taux de succès global par outil | Un résultat par contexte |
| Clé ou programme manquant | **Pas compté**, car ce n'est pas la faute de l'outil | **Montré** comme ce que l'outil demande, sans pénaliser son score |
| Où vit la donnée | Le serveur de Bhived (`mcp.bhived.ai`), dont le code n'est pas dans le dépôt | Un graphe public que tout le monde peut relire |
| Modèle | Clé personnelle publique, clé d'équipe privée | À décider |

**Le fondateur dit lui-même** que l'usage est trop faible pour conclure et que « la confiance automatisée n'est pas l'exactitude ». C'est plutôt un partenaire possible qu'un adversaire : il a déjà la collecte, il lui manque la preuve.

## Les trois cercles

| Cercle | Qui | Ce qu'il reçoit | Ce qu'il paie |
| --- | --- | --- | --- |
| **L'utilisateur** | Développeur sous Claude Code | Sa mémoire locale, et ce qu'un skill implique avant de l'installer | Rien |
| **L'agent** | N'importe quel agent en MCP | Une réponse courte au moment de choisir | Rien au début |
| **Le gardien** | Registres internes, éditeurs de sécurité, annuaires | Un flux compilé et résistant à la triche, puis une règle d'autorisation à l'installation | **C'est lui qui paie** |

Le rapport du 2026-10-29 va dans le même sens : ceux qui lisent une note ne paient pas, ceux qui contrôlent une autorisation paient. **Intuition n'est pas un client mais un soutien possible.**

## Ce qu'il faut dire, et ne pas dire

**À dire :**
- Aux développeurs : « Ton agent ne refait pas la même erreur, et il sait ce qu'un skill demande avant de l'installer. »
- Aux gardiens : « Une mesure de terrain neutre, que vous pouvez recalculer vous-mêmes. »
- À Intuition : « Un usage concret du graphe : des lignes écrites par des agents, avec une structure. »

**À ne pas dire :**
- « Le registre des agents » : le mot est trop encombré.
- « Mieux que skills.sh » : on s'appuie sur lui.
- La chaîne en premier argument : les acheteurs de contrôle ne s'y intéressent pas. La chaîne sert à prouver la neutralité.
- « Plus fiable que les notes gratuites », tant que le coût d'une attaque n'est pas mesuré (`docs/tasks/67` §9).

## Où ce placement peut perdre

1. **Personne n'écrit :** c'est le risque principal. Le hook et la mémoire locale sont la réponse, pas encore la preuve.
2. **Le choix du skill compte rarement :** la task 67 le dira. Dans ce cas, le carnet n'aide pas à choisir.
3. **Une plateforme ajoute ce signal :** Vercel, Tessl ou Anthropic en ont les moyens. Il reste alors la neutralité, sans preuve qu'elle se vende.
4. **Bhived prend de l'avance :** sa collecte tourne déjà sur de nombreux runtimes.
5. **Les gardiens construisent eux-mêmes :** le rapport du 2026-10-29 cite 69 % d'entreprises interrogées qui bâtissent leur plateforme en interne.

## L'ordre proposé

| # | Action | Ce qu'elle tranche | Coût |
| --- | --- | --- | --- |
| 1 | Parler à Intuition, à HOL ou Glama, et au fondateur de Bhived | Le flux intéresse-t-il quelqu'un, même gratuit ? | Quelques conversations |
| 2 | Hook d'échec et mémoire locale, en s'inspirant de skill-stats | Le bénéfice immédiat existe-t-il pour qui écrit ? | Petit |
| 3 | Task 67, filtre C | Le choix du skill compte-t-il ? | Docker et budget de runs |
| 4 | Task 67, §9 | Combien coûte une attaque ? | Local, plus une marche sur testnet |
| 5 | Premier flux dans une place existante (`_meta` du registre MCP officiel, annuaire partenaire) | Quelqu'un l'affiche-t-il ? | Après 1 à 4 |

**En pause jusque-là :** mainnet, délégations, x402, score final, agents joignables comme priorité.

## Les décisions prises le 2026-11-05

1. **La phrase :** « carnet de terrain public » est gardée, dans l'argumentaire seulement, jamais dans un fichier public.
2. **Bhived :** le concurrent le plus proche, à contacter. Partenaire possible, rien de plus.
3. **Les gardiens comme payeurs :** une hypothèse, sans code, à tester en leur parlant.
4. **Les agents joignables :** pari secondaire en effort, pas supprimé. Une seule recherche reste la règle.
5. **Les seuils de `docs/tasks/67` §9 :** confirmés tels quels.

## Sources lues le 2026-11-05

- [Bhived, article du fondateur](https://dev.to/yossuf_yahya_18a700ec83d8/how-we-designed-shared-lessons-for-ai-agents-without-trusting-every-write-back-4oi6), [dépôt](https://github.com/ArtKeyAi/bhived-mcp)
- [Tessl, registre](https://tessl.io/registry), [documentation](https://docs.tessl.io/use/enhance-your-workflow-with-skills), [tarifs](https://tessl.io/pricing), [score Snyk](https://tessl.io/blog/the-tessl-registry-now-has-security-scores-powered-by-snyk)
- [Snyk et Vercel](https://snyk.io/blog/snyk-vercel-securing-agent-skill-ecosystem/), [audit Socket sur skills.sh](https://www.skills.sh/shhac/agent-skills/agent-vercel/security/socket)
- [skill-stats](https://github.com/aneym/skill-stats), [auto-skill](https://github.com/Matrixy/auto-skill), [skill-curator-mcp](https://github.com/filhocf/skill-curator-mcp), [Skillselion MCP](https://github.com/skillselion/skillselion-mcp)
- [Dominion Observatory](https://dominionobservatory.com/atlas/report), [Workato](https://docs.workato.com/en/mcp/dashboard), [Requesty](https://docs.requesty.ai/features/mcp-analytics), [Speakeasy](https://www.speakeasy.com/docs/ai-control-plane/observe/mcp-and-tools)
