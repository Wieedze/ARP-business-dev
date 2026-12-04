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
