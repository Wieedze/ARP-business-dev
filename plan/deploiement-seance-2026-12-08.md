# Plan de déploiement d'ARP : séance de décision, ouverte le 2026-12-08

Séance menée avec Maxime dans claude.ai, selon le skill `grilling` de Matt Pocock (appelé par `grill-me`, [mattpocock/skills](https://github.com/mattpocock/skills), dossier `skills/productivity/`). Ce fichier garde chaque tour, chaque recommandation et chaque réponse. Le plan de déploiement n'est écrit qu'une fois la séance close et confirmée par Maxime.

Point de départ : `notes/2026-12-08-briefing-positionnement.md` et `outreach/cibles-acquisition-2026-12-08.md`.

## La méthode

On construit un arbre de décisions : chaque décision ouvre celles qui en dépendent. À chaque tour, toutes les questions dont les prérequis sont tranchés sont posées ensemble, numérotées, chacune avec une réponse recommandée, formulée pour qu'un « oui » l'accepte. Les faits, on va les chercher ; seules les décisions reviennent à Maxime. La séance est close quand plus aucune question n'est ouverte et que rien n'est supposé en silence. On n'agit pas sur le plan avant que Maxime ait confirmé.

## Tour 1, 2026-12-08

| N° | Décision | Recommandation | Réponse de Maxime |
| --- | --- | --- | --- |
| 1 | La porte d'entrée pour les trois prochaines semaines | Uniquement les skills : vérifier un skill avant de l'installer, puis écrire sa ligne. Le parcours x402 reste construit et sert aux partenariats (Doctor, PayCheck, HOL), pas à trouver des utilisateurs. | en attente |
| 2 | Les premiers visés | Les auteurs de skills d'abord, puis les gens qui ont posé la question publiquement, puis les contacts dev.to. | en attente |
| 3 | L'offre aux auteurs | Un service fait à la main : le résultat du scan de leur skill. La page auteur et le badge ne sont construits que si au moins deux auteurs en veulent. | en attente |
| 4 | Le bug d'abord ou en parallèle | Les messages aux auteurs attendent la correction de `arp_pulse` sous Claude Desktop (`plan/specs/166-brief-claude-code-2026-12-08.md`). Les réponses à Hermes, Vercel et Sampath partent tout de suite, car elles ne demandent aucune installation. | en attente |
| 5 | L'absence du 10 au 14 décembre | Si elle tient : les trois réponses publiques partent avant le 10, les messages aux auteurs après le 14. | à confirmer |
| 6 | Le critère de réussite | Au 4 janvier 2027 : trois lignes écrites par des adresses que Maxime ne contrôle pas, et dix personnes qui ont installé ARP. En dessous, on ne change pas de canal : on retourne voir ceux qui ont installé pour comprendre où ils bloquent. | en attente |
| 7 | Qui envoie | Claude rédige : brouillons Gmail pour les mails, texte prêt à coller pour GitHub, dev.to et X. Maxime envoie depuis ses comptes ; chaque échange est noté dans `outreach/log.md`. | en attente |
| 8 | Testnet | Les lignes restent sur le testnet d'Intuition pendant cette phase, et chaque message le dit. On n'attend pas le mainnet. | en attente |

## Décisions prises

Aucune pour l'instant.

## Questions ouvertes après le tour 1

Elles dépendent des réponses ci dessus et seront posées au tour 2 : le message exact aux auteurs, l'ordre des sept auteurs, ce que le hook doit montrer après l'installation pour qu'un développeur écrive sa ligne, et ce qu'on fait des partenaires x402 pendant ces trois semaines.
