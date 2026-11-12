# ARP, l'agrégateur qui vérifie

**Statut :** note interne du 2026-11-09, **non commitée** : ce dépôt est public, comme la note de
placement du 2026-11-05 à côté. Rien ici n'est construit.
**Côté technique :** `docs/33_THE_HIRE_LOOP.md` et l'ADR `0148` dans le dépôt ARP, qui ne disent que
les choix techniques.
**Complète :** `research/2026-11-05-placement-strategique.md`.

---

## L'idée en une phrase

**ARP lit les signaux de tout le monde sur les agents et les services payants, les vérifie contre le
paiement qui les soutient, et publie un seul flux classé, avec le contexte (domaine, raison d'échec)
que personne d'autre n'a.**

## Pourquoi c'est une force et pas un doublon

Chacun garde aujourd'hui sa propre vue :

| Qui | Ce qu'il garde | Ce qui lui manque |
| --- | --- | --- |
| ERC-8004, Reputation Registry | une note et un tag par feedback, gratuits | le contexte, et une vérification du paiement |
| ERC-8183, évaluateur | l'attestation d'un job | la vue sur tous les jobs d'un prestataire |
| x402 Doctor (Fizzl) | un verdict avant paiement, des rapports de résultat | le registre partagé : ses rapports restent chez lui |
| x402 Bazaar | le catalogue des services payants | ce qui s'est passé après le paiement |
| HOL, Glama, Dominion | si un serveur répond | si le travail a été fait |

ARP ne refait ni le paiement, ni le séquestre, ni la vérification avant paiement, ni le catalogue. Il
refait **une** chose que chacun fait seul et mal : **vérifier qu'un retour correspond à un vrai
paiement**. C'est ce qui rend un flux commun fiable, et c'est ce qui manque pour qu'un agrégateur
puisse s'en servir sans faire confiance à la source.

## Ce que chaque partenaire y gagnerait

- **HOL** (ou tout annuaire) : un flux classé par domaine, déjà vérifié, à afficher à côté de « ça
  répond ». Ça rejoint la note du 2026-11-05 : les agrégateurs lisent ARP, pas Intuition.
- **Fizzl** : la ligne « N payeurs, M n'ont rien reçu » à côté de son verdict, sans tenir lui-même un
  registre partagé.
- **Les lecteurs de 8004** (8004scan et les autres) : les retours observés d'ARP arrivent dans le
  registre qu'ils lisent déjà, avec ARP comme source (choix 4 de l'ADR `0148`).

## Ce que ça demande avant d'en parler

1. Une ligne d'embauche observée de bout en bout : un vrai paiement, sa preuve vérifiée à la lecture.
   Rien de ça ne tourne aujourd'hui (x402 attend le mainnet, ADR `0102`).
2. Le flux de lecture daté et signé (choix 5).
3. Des auteurs indépendants : aucune colonne n'est corroborée au 2026-11-09 (`docs/32`).

## Les risques

- Un agrégateur vit de ses sources. Si les autres ne publient pas leurs signaux, il n'y a rien à
  agréger. À vérifier dans les conversations (HOL, Fizzl, Intuition), avant de construire.
- « Vérifier » doit rester vrai : une preuve qui ne passe pas reste au palier déclaré, et le flux le
  dit.
