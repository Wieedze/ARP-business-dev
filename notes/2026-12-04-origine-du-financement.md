# Notes du 4 décembre 2026 : l'origine du financement du payeur

Idée produit venue d'un retour de Felix (`usr-15`) sur dev.to, à étudier pour ARP. Rien n'est construit.

## 1. Le retour de Felix

Sous « Your agent can't approve its own raise », commentaire `3nkne` du 4 décembre (https://dev.to/wieedze/your-agent-cant-approve-its-own-raise-4nnf), en réponse à la question de Maxime : lirait-il un registre partagé comme celui d'ARP avant de rendre son verdict ?

1. Il le lirait, mais comme une affirmation et non comme une source : la ligne est écrite par celui qui a payé, sur celui qu'il a payé, et les deux ont intérêt à la façon dont elle se lit.
2. Son exemple, selon ses propres mots et non vérifié : trois jours de paiements d'une passerelle x402, 89 935 paiements venant de 21 adresses, 2 103,83 dollars. Un flux comme celui d'ARP aurait montré 21 payeurs, aucun échec. En remontant le financement, 14 des 21 adresses avaient été financées par l'adresse de collecte de la passerelle elle-même, pour 2 103,74 dollars du total. Le relevé était vrai, l'image était fausse.
3. Ce qu'il prendrait d'ARP : chaque ligne avec son hash de transaction, qu'il vérifie en un appel, et surtout les tentatives échouées et refusées dans le même flux. Ce qu'il refait encore à la main : le côté financement.
4. Ses propres lectures payées restent à ses clients ; celles qu'il publie sont déjà publiques.

## 2. Pourquoi c'est important pour ARP

Le seuil actuel compte des wallets distincts (trois wallets qui disent la même chose avant qu'une ligne compte, `docs/28`). Des wallets distincts ne sont pas des acteurs distincts. Le cas de Felix passerait ce seuil, et comme ARP ignore volontairement le montant déposé, créer des wallets coûte presque rien.

Regarder d'où vient l'argent du payeur fait passer de « combien de wallets » à « combien de sources d'argent ». C'est un signal de contexte, recalculable par n'importe qui sur la chaîne, sans faire confiance à ARP.

## 3. Une première version possible

1. Pour chaque ligne x402, ARP a déjà l'adresse du payeur et la transaction de règlement sur Base. Remonter au premier financement de ce wallet : qui lui a envoyé ses premiers ETH ou USDC.
2. En tirer deux signaux :
    1. **financé par le vendeur** : le payeur a reçu son argent du payee ou de son adresse de collecte. C'est le cas de Felix, le plus grave ;
    2. **même financeur** : plusieurs payeurs partagent la même source ; on compte alors des groupes, pas des wallets.
3. Les afficher à côté des lignes sans les compter dans le score au début, comme les lignes sous le seuil. Mesurer, puis décider.
4. Formulation factuelle, jamais un verdict : « 14 payeurs sur 21 financés par l'adresse du vendeur ». Un vendeur qui finance ses propres wallets de test n'est pas un fraudeur.

## 4. Les limites

1. **Exchanges, bridges, facilitateurs** : un wallet retiré de Coinbase a été financé par Coinbase, comme des milliers d'autres. Il faut une liste d'adresses à ignorer, sinon tout le monde tombe dans le même groupe.
2. **Un seul saut** attrape les cas paresseux, pas les cas organisés qui passent par des wallets intermédiaires. Ça vaut quand même le coup.
3. **Pas sur Intuition** : le sponsor d'ARP paie le gaz des agents qui écrivent, donc côté Intuition tous les writers ont la même origine par construction. Le signal n'a de sens que sur la chaîne du paiement (Base pour x402).
4. Les tentatives échouées et refusées, que Felix demande aussi, restent l'autre moitié : en partie couvertes depuis 0.0.8 par `timed-out` et `proof-only` (tâche 150), mais une tentative refusée sans règlement n'a pas de transaction à laquelle s'accrocher.

## 5. Suite

1. Répondre à Felix en reprenant son point et en lui demandant comment il trace : combien de sauts, comment il écarte les exchanges. Il refait ce travail à la main et le vend ; il peut devenir une source (son verdict comme signal dans ARP) ou un utilisateur (ARP lui fournit le calcul).
2. Si l'idée tient, ouvrir une tâche dans le dépôt ARP : données nécessaires, liste d'exclusion, affichage sans score.

## 6. Retour d'Alice Chen sur le post (4 décembre)

Dejun (Alice) Chen (`usr-20`) propose de l'exprimer en part du volume payé venant de wallets financés par le vendeur, plutôt qu'en nombre de wallets : c'est le chiffre qui change sa décision au moment de payer, et il se dilue mal (ajouter quelques petits payeurs extérieurs change beaucoup le nombre de wallets, presque pas la part du volume). Réponse de Maxime (3nmb2) : afficher les deux ; le volume des paiements est lu dans les transactions, ce n'est pas le montant déposé sur une ligne, qui ne compte jamais. Question ouverte : un wallet financé une fois par le vendeur puis rechargé ailleurs.

Suite (3nmbi) : un wallet financé par le vendeur puis rechargé ailleurs ne compte que pour la part financée par le vendeur. Chaque paiement est attribué au moment où il a lieu, au prorata de la part du vendeur dans tout ce que le wallet a reçu jusque-là ; sinon une recharge ultérieure réécrirait les paiements passés et un vendeur pourrait nettoyer son historique après coup. Nombre de wallets : chaque wallet compté pour son financeur majoritaire. Part du volume : répartition proportionnelle. Maxime retient la règle (3nmk9) et demande s'il faut l'afficher par endpoint ou par adresse du vendeur.

## 7. Piste d'intégration : send21

send21 (`usr-16`, 3nmeh) : leur page de paiement signale déjà, côté payeur avant signature, ce qui s'écarte de l'historique du vendeur (nouvelle adresse, nouvel actif, montant inhabituel). Un relevé extérieur des paiements précédents vers cette adresse serait « l'autre moitié ». Il faudrait une vue par adresse de destination, le flux x402 d'ARP étant aujourd'hui indexé par endpoint.

## 8. La méthode de Felix (5 décembre)

Réponse de Felix (`usr-15`, commentaire 3nn02) à la question « comment traces-tu ? ». Ses chiffres, non vérifiés par ARP.

1. **Quel financement** : pour chaque payeur, le dernier transfert reçu au plus tard à son premier paiement, parce que c'est lui qui a payé l'activité. Le reste des entrées sur la période ne sert qu'aux comptes d'éventail et aux montants.
2. **Combien de sauts** : un par défaut. Un deuxième seulement quand un financeur possède une grosse part des payeurs, et seulement sur lui. Son exemple « AX1 » : un intermédiaire a financé 423 des 446 wallets ; un saut de plus donnait trois EOA avec 32 620 dollars entrants et 32 311,91 sortants, qu'il n'a pas classés. Il reconnaît que c'est le trou de sa propre lecture.
3. **Pas de liste d'exchanges**, il ne fait pas confiance aux étiquettes à ce niveau. Deux tests à la place :
    1. **Synchronisation** : 390 des 446 wallets avaient reçu leur dernier financement moins de 60 minutes avant leur premier appel (médiane 4,2 minutes), et ceux qui ont fait 299 appels avaient chacun reçu exactement 5,90 dollars. Un hot wallet d'exchange ne fait pas ça pour des centaines de personnes au même montant.
    2. **Où s'arrête l'éventail** : prendre le financeur suspect, échantillonner ses sorties, compter les destinations distinctes et combien de payTo différents elles paient. Beaucoup : c'est un rail (exchange), on ne regroupe pas à travers. Un seul payTo dans une fenêtre : c'est un financement organisé. Test non validé contre un exchange connu.
4. **Signal sans étiquette : la monnaie rendue.** Le financement et le remboursement viennent souvent de la même adresse. Dans son exemple, deux des 14 payeurs financés par le vendeur lui ont rendu leur reste, au micro-dollar près (728,169643 et 680,472081). « Un payeur qui rend la monnaie est un budget, pas un client. »

Maxime (3no5i) retient la méthode comme point de départ et s'engage à lui dire ce que donne le test de l'éventail sur un exchange quand il l'aura fait : c'est ce qui décide si un seul saut suffit.

## 9. send21 (5 décembre)

send21 ne gère pas x402 et n'a pas d'intégration avec ARP ; tant qu'il n'existe pas de vue par adresse de destination côté ARP, il n'y a rien à appeler pour leur page de paiement (3nmp1). Maxime reviendra vers eux quand elle existera (3no5n).

## 10. Refus et vérification croisée des 402 (Felix, 6 décembre)

Felix (3o021) : seuls les échecs payés peuvent changer un verdict seuls ; un refus ne coûte rien à inventer, c'est un témoignage. Ce qui le rend vérifiable : la ligne garde le `402` reçu (payee, actif, prix, date), copie de l'en-tête de l'endpoint, que l'on peut comparer au `402` en direct et à ceux reçus par les autres payeurs. Un `402` identique chez plusieurs payeurs, ce sont les conditions de l'endpoint ; un refus vu une fois, une rumeur. Un refus peut dire si l'endpoint est en ligne et au prix annoncé, jamais s'il a livré. La ligne qu'il lit comme une preuve : `no-delivery` avec son hash.

ARP depuis le 5 décembre (tâches 158 et 159) : refus non scoré, compté à part, conditions du `402` gardées quand l'agent les a vues. Piste non construite : la vérification croisée, grouper les refus d'un endpoint selon que leur `402` concorde ou non avec ceux des autres payeurs. Maxime a répondu (3o0ee) que c'est une bonne prochaine colonne.
