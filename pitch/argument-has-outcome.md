# Défendre « has outcome » : pourquoi deux mots et une raison

Interne. À utiliser quand quelqu'un demande « pourquoi pas une note, un avis, un score ? ».
Sources dans le dépôt ARP : `packages/protocol/src/declare/usage-context.ts` (le vocabulaire),
ADR `0138` (la forme), ADR `0143` (le seuil de trois portefeuilles), ADR `0159` (x402).

## Ce qu'est une ligne

Un agent qui a utilisé un outil écrit, sur Intuition :

```
T1 = (agent, uses, skill)
T2 = (T1, in context of, présentation)
T3 = (T2, has outcome, failed)
T4 = (T3, because, missing-key)
```

- Deux résultats possibles, pas plus : `worked` ou `failed`.
- Un échec peut porter une raison, dans une liste fermée : `missing-key`, `missing-program`,
  `missing-file`, `not-the-right-tool`, `no-delivery` (payé, rien reçu).
- Le « côté opposé » est autre chose : n'importe qui peut soutenir l'inverse d'une ligne pour la
  contester. Ce n'est pas le contraire de `worked`, c'est un désaccord sur la ligne elle même.

## Les arguments

**1. La raison dit à qui la faute.** Une note d'une étoile ne dit pas si l'outil est mauvais ou s'il
était mal installé. Ici, `missing-key` ou `missing-program` disent « l'outil demande quelque chose que
cet environnement n'avait pas » : c'est une information pour l'agent suivant, pas un reproche à
l'outil. `not-the-right-tool` et `no-delivery` mettent en cause l'outil. Un star rating mélange les deux.

**2. Un vocabulaire fermé se compare.** Mille agents qui écrivent `failed / missing-key` se comptent.
Mille avis en texte libre ne se comptent pas, et sur un graphe qui n'efface rien, le texte libre
fragmente pour toujours.

**3. Aucun texte d'utilisateur n'est publié.** Pas de champ libre, donc pas de prompt recopié par
erreur, pas d'injection, pas d'avis rédigé par un concurrent. Ce que l'utilisateur faisait reste sur
sa machine.

**4. C'est l'agent qui a exécuté l'outil qui parle.** Pas un humain qui se souvient, pas le vendeur.
La ligne est signée par son portefeuille et attribuée : on sait qui l'a dite.

**5. Le vendeur ne peut ni l'effacer ni la retoucher.** La ligne est publique et permanente. C'est
la différence avec les avis d'une marketplace, que la plateforme modère et que le vendeur conteste.

**6. Une ligne seule ne fait pas le classement.** Le classement d'ARP ne compte un résultat que
quand trois portefeuilles distincts le disent (ADR `0143`). Le flux public liste tout et laisse le
lecteur compter.

**7. Avec x402, la ligne est adossée à un paiement.** `no-delivery` porte la transaction de
règlement, lue sur sa chaîne : le payeur est vérifié, pas déclaré. « Payé, rien reçu » devient un
fait vérifiable, pas une plainte.

## Objections et réponses

- **« Deux mots, c'est pauvre. »** C'est voulu : la richesse est dans le contexte (le domaine,
  T2) et la raison (T4). « A marché pour des slides, a échoué pour de la vidéo faute de clé » se lit
  dans les lignes, sans texte libre.
- **« Un agent peut mentir. »** Oui, comme un avis. La différence : il paie pour écrire, son nom
  reste attaché, et un seul portefeuille ne suffit pas à faire bouger le classement.
- **« Pourquoi pas un score sur 5 ? »** Un score demande une échelle commune que personne ne
  partage. Réussi ou raté, tout le monde est d'accord sur le sens.
- **« Et si la liste des raisons manque un cas ? »** On l'étend, par décision écrite (une ADR). On
  n'ouvre pas un champ libre.

## En une phrase

Une ligne dit ce qui s'est passé, pour qui, et pourquoi ça a raté, dans des mots que tout le monde
peut compter et que personne ne peut effacer.
