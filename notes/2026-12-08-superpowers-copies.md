# Les dépôts « superpowers » de ai-video-generation, 2026-12-08

Vérification demandée par `plan/specs/166-brief-claude-code-2026-12-08.md` (partie B, point 3) avant tout article sur ce signal. Faits lus le 2026-12-08 dans Claude Code, avec `arp_pulse` (skills@1.7.6 embarqué) et l'API publique de GitHub (`gh api`). Ce document décrit ce qui est visible. Il ne prête aucune intention à personne.

## En bref

Les dépôts appelés `superpowers` qui publient `ai-video-generation` ne sont pas des copies faites par des inconnus. Ils ont tous le même dernier commit, du 2026-11-21, signé par le compte GitHub `okaris` (Ömer Karışman). Son profil indique inference.sh comme entreprise, et c'est lui aussi qui commite dans `inference-sh/skills`, le dépôt officiel d'inference.sh.

Ces dépôts n'ont aucun lien avec `obra/superpowers`, dont ils ne reprennent que le nom. Le contenu est différent : `obra/superpowers` est une méthode de développement, alors que ceux-ci sont les skills d'inference.sh, qui passent par la CLI `belt` et demandent une connexion.

L'histoire qui tient n'est donc pas « des inconnus copient un skill célèbre ». Elle est plutôt celle-ci : un même éditeur publie le même skill sous une dizaine d'organisations GitHub appelées `superpowers`, qui totalisent plusieurs millions d'installs sur skills.sh, alors que son dépôt officiel en affiche 14.

## Ce qu'arp_pulse renvoie

Recherche `ai-video-generation`, 2026-12-08.

| Dépôt | Installs (skills.sh) | content_id | Même contenu dans |
| --- | --- | --- | --- |
| 101-skills/superpowers | 1,1 M | d896bd88 | magentosh 978,5 K ; qu-skills 934,5 K ; skills-shell 934,2 K ; bankai-skills 695,1 K ; its-a-skill-issue 657,6 K ; skills-101 13 ; halt-catch-fire/superpowers 11 ; halt-catch-fire/mutiny 11 |
| beltsh/superpowers | 597,3 K | ffe0ab46 | whytryharder/superpowers 85,9 K ; inference-sh/skills 14 |

Il existe donc deux versions du fichier, qui diffèrent de moins de 100 octets (7 399 et 7 488). La version de `beltsh` est identique à celle du dépôt officiel `inference-sh/skills`. Toutes deux déclarent la CLI `belt` et contiennent `belt login` à la ligne 20. Elles ne nomment aucune clé et ne contiennent aucun script.

## Ce que GitHub montre

| Dépôt | Créé le | Dernier push | Étoiles | Fork de | Description |
| --- | --- | --- | --- | --- | --- |
| inference-sh/skills | 2026-01-31 | 2026-12-04 | 834 | non | « inference.sh Agent skills for using our API… » |
| skills-101/superpowers | 2026-08-08 | 2026-08-03 | 17 | inference-sh/skills | même description qu'inference.sh |
| its-a-skill-issue/superpowers | 2026-08-12 | 2026-11-26 12:18:59 | 0 | non | même description qu'inference.sh |
| halt-catch-fire/superpowers | 2026-08-12 | 2026-08-12 | 1 | non | « inference.sh Agent skills » |
| magentosh/superpowers | 2026-08-28 | 2026-11-26 12:19:03 | 7 | skills-101/superpowers | même description qu'inference.sh |
| 101-skills/superpowers | 2026-08-31 | 2026-11-26 12:18:48 | 41 | non | « Agent superpowers » |
| qu-skills/superpowers | 2026-09-02 | 2026-11-26 12:19:07 | 4 | non | « Agent superpowers » |
| skills-shell/superpowers | 2026-09-02 | 2026-11-26 12:19:11 | 9 | non | « Agent superpowers » |
| bankai-skills/superpowers | 2026-09-14 | 2026-11-26 12:18:51 | 0 | 101-skills/superpowers | « Agent superpowers » |
| whytryharder/superpowers | 2026-11-13 12:12:42 | 2026-11-26 12:19:14 | 0 | non | aucune |
| beltsh/superpowers | 2026-11-13 12:12:50 | 2026-11-26 12:18:55 | 8 | non | aucune |
| obra/superpowers (pour comparaison) | 2025-10-09 | 2026-12-08 | 334 758 | non | « An agentic skills framework… » |

Ce que ce tableau montre :
- Huit de ces dépôts ont reçu un push le 2026-11-26 entre 12:18:48 et 12:19:14 UTC, soit en 26 secondes.
- Les neuf dépôts dont on a lu le dernier commit ont ce même commit : auteur `okaris`, daté du 2026-11-21 17:03:34, message « skills: image-editing and video-enhancement descriptions under the registry's 1024-character limit ». `skills-101` et `halt-catch-fire` n'ont pas été lus de cette façon.
- `okaris` (Ömer Karışman) indique « inference.sh » comme entreprise sur son profil GitHub, et il est l'auteur du dernier commit de `inference-sh/skills` (2026-11-27).
- `beltsh` et `whytryharder` ont été créés à 8 secondes d'intervalle.
- `101-skills` est une organisation créée le 2026-07-07, sans description ni site.
- Les étoiles sur GitHub (0 à 41) sont sans commune mesure avec les installs sur skills.sh (85,9 K à 1,1 M).

## Ce qu'on ne sait pas

- Comment skills.sh compte un install, et si ces chiffres viennent d'installations réelles.
- Si inference.sh publie ces dépôts officiellement, ou si `okaris` le fait à titre personnel.
- Pourquoi le nom `superpowers` a été choisi.

Aucune de ces questions ne se tranche avec les données publiques lues ici.

## Pour un éventuel post 3

On peut affirmer, preuves à l'appui :
- un même skill apparaît sous une dizaine de noms de dépôt, avec plusieurs millions d'installs en tout ;
- le dépôt officiel du même éditeur en affiche 14 ;
- rien dans les installs ne dit si le skill a marché pour quelqu'un ;
- `arp_pulse` montre en un appel que ces dépôts ont le même contenu.

Il ne faut pas écrire « copies », « faux », « gonflé » ni « fraude ». Il ne faut pas non plus laisser entendre un lien avec obra.

Avant de publier, envisager de demander à inference.sh (ou à `okaris`) pourquoi ces dépôts existent : ils ont peut-être une raison simple, comme la distribution, des tests ou des noms d'équipe.
