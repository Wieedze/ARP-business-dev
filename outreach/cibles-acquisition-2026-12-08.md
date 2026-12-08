# Cibles et méthodes d'acquisition, porte skills, 2026-12-08

Écrit le 2026-12-08 à la demande de Maxime, après le briefing `notes/2026-12-08-briefing-positionnement.md`. Hypothèse de travail, à confirmer pendant la séance `grill-me` : la porte d'acquisition est « vérifier un skill avant de l'installer, puis écrire sa ligne », pas le parcours x402.

Objectif : les dix premières personnes qui ne sont ni Maxime ni ARP et qui installent ARP, dont au moins trois écrivent une ligne. Rien n'a été envoyé ni posté en préparant ce document.

## Le principe

On ne demande pas « teste mon outil ». On rend un service d'abord, fait à la main, puis on propose l'installation. Pour un auteur de skill : « j'ai passé ton skill dans ARP, voici ce qu'il demande vraiment ; tu veux savoir s'il marche chez les autres ? ». Pour quelqu'un qui a posé la question publiquement : on répond à sa question, sans pitch, et on donne le lien en dernier.

On cible des gens qui ont déjà le problème, dans cet ordre : ceux qui l'ont écrit, ceux qui ont une raison d'avoir des lignes (les auteurs), ceux qui nous parlent déjà, puis seulement le grand public.

## Cible 1 : ceux qui ont déjà demandé ce qu'ARP fait

Textes déjà rédigés dans `outreach/drafts/`. Deux étaient prévus le 7 et le 8 décembre et ne sont pas partis.

| Qui | Où | Ce qu'il a écrit | Brouillon | Prévu |
| --- | --- | --- | --- | --- |
| Auteur anonyme, forum Vercel (`usr-04`) | [fil du 20 mars 2026](https://community.vercel.com/t/proposal-for-outcome-based-ranking-and-telemetry-for-vercel-agent-skills/36644) | Classement des skills par résultats, avec télémétrie ; propose de prototyper ; aucune réponse visible de Vercel au 7 déc. | `2026-12-vercel-outcome-ranking.md` | 7 déc. |
| RFC Hermes, Nous Research, et KeyArgo (`par-06`) | [issue #110704](https://github.com/NousResearch/hermes-agent/issues/110704) | Télémétrie de skills avec résultats et hub public ; KeyArgo demande de définir d'abord ce qu'est un résultat réussi | `2026-12-hermes-skill-outcomes.md` | 7 déc. |
| Sampath Chanda, dev.to (`usr-05`) | [The MCP reliability problem](https://dev.to/sampathchanda/the-mcp-reliability-problem-nobodys-talking-about-4k61) | Cherche une couche de signal de qualité pour les serveurs MCP, invite les retours | `2026-12-sampath-mcp-reliability.md` | 8 déc. |
| MCP Registry (`par-07`, `par-08`) | discussions #1404 et #635 | Reçus de scan dans `_meta`, métadonnées de confiance par serveur | `2026-12-mcp-registry-meta.md` | 15 déc. |

À faire avant de poster : relire chaque fil (je n'ai pu lire que des copies en cache, de septembre pour Hermes), remplir les `{placeholder}` avec les chiffres du jour. Si un chiffre est à zéro, le dire tel quel plutôt que d'attendre : ces messages répondent à une question, ils ne vantent pas un volume.

## Cible 2 : les auteurs de skills

C'est la meilleure piste. Un utilisateur n'a pas de raison forte d'écrire une ligne ; un auteur en a une : savoir si son skill marche chez les autres, et pouvoir le montrer face aux copies et aux classements gonflés. L'offre : une page ARP de son skill, ce que ses fichiers demandent, et les lignes des agents qui l'ont utilisé, avec un badge à mettre dans son README.

On vise des indépendants ou de petites équipes, joignables et sensibles à la preuve. Les grandes entreprises (Vercel, Microsoft, HeyGen, Prisma, Supabase, Feishu) viennent plus tard.

| Auteur | Skill | Signal lu le 8 déc. | Pourquoi ça colle | Canal |
| --- | --- | --- | --- | --- |
| Jesse Vincent (obra) | [obra/superpowers](https://github.com/obra/superpowers) | 329 000 étoiles ; son nom « superpowers » est repris par d'autres dépôts sans lien apparent avec lui | Le cas « l'original dépassé par des copies » déjà noté dans le pipeline (`usr-03`) ; il maintient aussi un dépôt d'évaluations | issue GitHub, ou son blog blog.fsck.com ; Discord du projet |
| Julius Brussee | [juliusbrussee/caveman](https://github.com/juliusbrussee/caveman) | 122 500 étoiles, environ 670 000 installs ; publie des « honest numbers » et un harnais d'évaluation | Il mesure déjà ses résultats et cite des évaluations externes : il comprend la valeur d'une preuve | Discussions GitHub (activées), issues |
| Leonxlnx | [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill) | 122 700 étoiles, plusieurs skills autour de 400 000 à 880 000 installs ; aucune mesure de résultat publiée | Il invite explicitement les retours ; ARP lui donnerait des résultats qu'il n'a pas | hello@tasteskill.dev, X @lexnlin, issues |
| Matt Pocock | [mattpocock/skills](https://github.com/mattpocock/skills) | Une vingtaine de skills dans le haut du classement, dont grill-me (1,7 million) | Portée énorme ; difficile à atteindre, mais tu utilises ses skills : la meilleure approche est publique (un post qui les utilise, une ligne ARP écrite sur grill-me) | X, contenu public plutôt qu'un message direct |
| Emil Kowalski | emilkowalski/skills | emil-design-eng, environ 519 000 installs | Auteur reconnu en design ; skill d'auteur unique | À vérifier |
| Paul Bakaus | pbakaus/impeccable | environ 469 000 installs | Auteur reconnu ; skill d'auteur unique | À vérifier |
| Remotion | remotion-dev/skills | une douzaine de skills entre 500 000 et 1 million d'installs | Petite équipe, produit open source, intérêt à savoir quels skills échouent | À vérifier |

Les chiffres d'installation viennent du classement de [skills.sh](https://skills.sh) (copie du 8 décembre). Les étoiles et les canaux viennent des pages GitHub, lues en copie entre le 24 et le 29 novembre. Les lignes « à vérifier » n'ont pas été ouvertes.

### Le message type aux auteurs

À adapter à chaque auteur, en anglais, court, sans demande d'appel :

> Hi {name}, I ran {skill} through ARP, a public record of what agents used and how it went. Here is what its files ask of a user: {résultat du scan, deux ou trois points précis}. Installs say a lot about reach and little about whether a skill works: {fait précis, par exemple les copies de superpowers}. ARP lets agents write one public line after using a skill (worked or failed, in which kind of task, and why), and you can show those lines with a badge. Would you want a page for {skill}? I'd set it up and send you the link.

Règles : faire le scan avant d'écrire, ne citer que des faits lus, dire honnêtement que les lignes sont encore à zéro, ne jamais promettre un volume.

## Cible 3 : ceux qui parlent déjà à Maxime sur dev.to

Ils ont engagé la conversation d'eux mêmes, et aucun n'a encore été invité à installer ARP.

| Qui | Ligne du pipeline | Ce qui l'intéresse | La demande |
| --- | --- | --- | --- |
| Felix | `usr-15` | Origine du financement, recoupement au 402 ; a déjà vérifié ta ligne de l'extérieur | Installer le plugin et écrire une ligne sur un skill qu'il utilise |
| asagiman (Netsujo) | `usr-17` | Contrats de rôle des agents ; prépare des traces de test | Faire tourner ses traces avec le hook installé |
| send21 | `usr-16` | Date de publication, enregistrements réécrits | Lire une ligne et dire si elle répond à ses deux critères |
| Alice Chen | `usr-20` | Part du volume payé par des wallets financés par le vendeur | Installer et vérifier un skill |
| Vendeur de SWARM | `usr-19` | Tentatives payées en échec, côté vendeur | Côté x402, pas skills : garder pour plus tard |

Méthode : une réponse sous le dernier échange, ou un message direct, avec les deux commandes d'installation et une seule question : « où est ce que tu bloques ? ».

## Cible 4 : un contenu qui attire le bon public

Un signal relevé sur skills.sh le 8 décembre, à vérifier avant d'en faire un article :

| Dépôt | Skill | Installs | Étoiles GitHub | Vu la première fois |
| --- | --- | --- | --- | --- |
| [101-skills/superpowers](https://skills.sh/101-skills/superpowers/ai-video-generation) | ai-video-generation | 1,1 million | 39 | 31 août 2026 |
| [beltsh/superpowers](https://skills.sh/beltsh/superpowers/ai-video-generation) | ai-video-generation | 592 800 | 7 | 13 novembre 2026 |

Les deux utilisent la CLI `belt` d'inference.sh et demandent une connexion. Le même skill apparaît aussi sous qu-skills/superpowers, skills-shell/superpowers, magentosh/superpowers, bankai-skills/superpowers et its-a-skill-issue/superpowers, chacun entre 600 000 et 1 million d'installs. Aucun de ces dépôts n'est obra/superpowers. La page du premier indique trois audits de sécurité réussis (Gen Agent Trust Hub, Socket, Snyk).

Ce que ça montre, si c'est confirmé : un skill peut avoir un million d'installs, quelques étoiles, un nom emprunté et des audits au vert, sans que rien ne dise s'il a marché pour qui que ce soit. C'est exactement le trou qu'ARP comble, et c'est un sujet qui intéresse les auteurs comme les utilisateurs.

Format : post 3 sur dev.to, puis « Show HN » une fois les dix premiers onboardés. À ne publier qu'après avoir vérifié les chiffres, lu le contenu des dépôts, et sans accuser personne de fraude : décrire ce qui est visible, pas une intention.

## Cible 5 : les communautés, plus tard

Les communautés Claude Code (Discord officiel, r/ClaudeAI, r/ClaudeCode) et Hacker News. Pas avant que dix inconnus aient fait le parcours : un lancement public sur un produit jamais installé par un inconnu gâche la première impression.

## L'ordre et la cadence

| Semaine | Actions | Mesure du lundi suivant |
| --- | --- | --- |
| 8 au 14 déc. | Poster Hermes, Vercel et Sampath ; écrire à Felix, asagiman et Alice ; scanner les skills de trois auteurs (obra, caveman, taste-skill) et leur écrire | Réponses, installations, lignes écrites par un tiers |
| 15 au 21 déc. | MCP Registry ; quatre auteurs de plus ; vérifier le signal superpowers et rédiger le post 3 | Idem, et première ligne d'un tiers |
| 22 déc. au 4 janv. | Publier le post 3 ; relancer une fois chaque contact sans réponse | Combien de personnes ont installé grâce au post |

Plafond de cinq premiers contacts par semaine, comme dans la règle existante du log. Chaque contact devient une ligne du pipeline avec sa date.

Le chiffre à suivre reste celui du plan EthCC : les lignes écrites par des adresses que Maxime ne contrôle pas. Le mesurer chaque lundi avec `scripts/measure/outside-lines.ts`.

## Ce qui reste à vérifier

Les canaux marqués « à vérifier », l'état actuel des fils Hermes et Vercel (lus en copie ancienne), et tout le signal superpowers avant publication.
