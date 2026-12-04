# Test « premier payeur » sur Base mainnet — pas à pas pour Maxime, 2026-12-04

Brief du 4 décembre, §3.2. **C'est ton argent et ton wallet : l'agent a préparé, toi seul décides et signes.** Rien
n'a été payé, signé ni écrit en préparant cette note. Aucun agent ne doit lancer les étapes 2 et 3 à ta place : la
règle d'ARP (`.claude/rules/security.md`, ligne ADR 0037) réserve au testnet 13579 une session d'agent qui signe avec
une clé brute, et la ligne ADR 0160 limite `scripts/demo/x402-e2e.ts` à Base Sepolia.

## Où on en est

- `bun run scripts/measure/outside-lines.ts` (tâche ARP 152, commit `fb5cab37` sur la branche
  `task-152-outside-lines`) : sur le testnet 13579, depuis le 2026-11-11, **9 lignes, aucune** d'un wallet qui ne soit
  ni à ARP ni à toi ; 19 dépôts sur une ligne, aucun d'un tel wallet. Les 9 : l'agent 12 sur le vendeur de démo x402,
  les agents 43 à 46 sur `anthropics/skills?skill=pdf`, l'agent 10 sur `coreyhaines31/marketingskills?skill=video`.
- Le flux principal `https://arp.intuition.box/feeds/x402-outcomes.json` (Base 8453) : 0 enregistrement, généré le
  2026-11-11. Le flux de test : 1 enregistrement (Base Sepolia, vendeur de démo).

**À dire honnêtement ensuite** : la ligne de ce test sera la tienne (l'agent 12 est une identité de test d'ARP, et
le script ci dessus la comptera comme nôtre). C'est le premier vrai paiement sur Base, pas encore un tiers.

## 1. L'endpoint à payer

Choisi dans la liste publique de Coinbase, l'API de découverte x402 (« Bazaar ») :
`https://api.cdp.coinbase.com/platform/v2/x402/discovery/resources?type=http&limit=100`, lue le 2026-12-04 vers
05:25 UTC (la page humaine équivalente : https://agentic.market). Puis son `402` lu en direct, en `GET`, le même
jour :

| | endpoint | prix | payTo (lu dans son 402) |
| --- | --- | --- | --- |
| **recommandé** | `https://api.onesource.io/api/chain/block-number` | 1000 unités = **0,001 USDC** sur Base | `0x52E29e0d2Aa49bfBfC548C0A9F2196F4aa51f3ea` |
| autre | `https://pro-api.coingecko.com/api/v3/x402/onchain/search/pools?query=weth` | 5000 = 0,005 USDC | `0x110cdBba7FE6434Ec4CE3464CC523942ad6Fb784` |

OneSource : un `GET` sans paramètre, schéma `exact`, `eip155:8453`, USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`,
`maxTimeoutSeconds` 3600. Rien de privé dans l'URL, donc rien à retirer. CoinGecko montre en plus le retrait des
valeurs : la ligne écrira `?query=` sans `weth` (ADR 0186). **Relis le 402 le jour même** : le prix et le payTo
peuvent changer, et ce sont eux que tu signes.

## 2. Qui paie : une seule adresse est acceptée

Le service de parrainage (`/line`) et le flux n'acceptent un paiement que **depuis l'adresse qui détient l'agent qui
écrit la ligne, ou depuis son `agentWallet`** (`apps/sponsor/src/routes/line.ts`, `x402-feed.ts`). `arp line` signe
avec `~/.arp/agent-key`, qui est l'agent 12, adresse `0x56BC52C2A0B863C39dBcBE9aC853f301D79bec42` ; l'agent 12 n'a pas
d'`agentWallet` (lu le 2026-12-04).

Deux façons, à toi de choisir :

- **A, la plus courte.** Envoie depuis ton wallet, toi même, environ **0,05 USDC sur Base** à `0x56BC…ec42`. Pas
  besoin d'ETH : en x402 `exact`, c'est le facilitateur du vendeur qui soumet le transfert (autorisation EIP-3009).
  Inconvénient : de l'argent réel sur une clé qui est un fichier de ta machine. Garde le montant minuscule.
- **B, sans argent sur un fichier.** Tu paies depuis ton propre wallet, après avoir fait de lui l'`agentWallet` de
  l'agent 12 : `setAgentWallet(12, tonWallet, deadline, signature)` sur le registre d'ARP du testnet
  (`0xC165A2AD2E540A4069E02834009161E2b4490d5A`), la signature EIP-712 venant de ton wallet et la transaction de
  `0x56BC…`. Aucun outil d'ARP ne fait ça aujourd'hui : il faudrait le préparer (petite tâche, testnet seulement).

## 3. Payer (aujourd'hui, hors du dépôt)

`scripts/demo/x402-e2e.ts` **refuse** ce test tel quel ; ce qu'il faudrait changer est en fin de note. D'ici là,
avec l'option A, le paiement est un appel `@x402/fetch` signé par `~/.arp/agent-key`, que **tu lances toi même** dans
ton terminal, depuis un dossier à toi (les paquets `@x402/*` 2.28.0 sont déjà dans les devDependencies d'ARP) :

```ts
// pay-once.ts — lancé par Maxime, jamais par un agent. Paie au plus MAX unités, au payTo lu, sur Base.
import {readFileSync} from "node:fs";
import {homedir} from "node:os";
import {x402Client} from "@x402/core/client";
import {registerExactEvmScheme} from "@x402/evm/exact/client";
import {wrapFetchWithPayment} from "@x402/fetch";
import {getAddress} from "viem";
import {privateKeyToAccount} from "viem/accounts";

const URL = "https://api.onesource.io/api/chain/block-number";
const PAY_TO = getAddress("0x52E29e0d2Aa49bfBfC548C0A9F2196F4aa51f3ea"); // relu dans le 402 du jour
const USDC = getAddress("0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913");
const MAX = 1000n; // 0,001 USDC
const raw = readFileSync(`${homedir()}/.arp/agent-key`, "utf8").trim();
const account = privateKeyToAccount((raw.startsWith("0x") ? raw : `0x${raw}`) as `0x${string}`);
if (account.address !== "0x56BC52C2A0B863C39dBcBE9aC853f301D79bec42") throw new Error(`clé inattendue: ${account.address}`);
const client = new x402Client();
registerExactEvmScheme(client, {
    signer: account,
    paymentRequirementsSelector: (_v, offers) => {
        const o = offers.find((x) => x.scheme === "exact" && x.network === "eip155:8453" && getAddress(x.asset) === USDC && getAddress(x.payTo) === PAY_TO && BigInt(x.amount) <= MAX);
        if (o === undefined) throw new Error("aucune offre dans la limite");
        return o;
    },
});
console.log("termsAt", new Date().toISOString());
const answer = await wrapFetchWithPayment(fetch, client)(URL);
console.log(answer.status, answer.headers.get("PAYMENT-RESPONSE"), (await answer.text()).slice(0, 300));
```

La clé est lue comme le fait `readKeyFile` (`packages/protocol/src/node/local-state.ts` : 64 caractères hex, avec ou
sans `0x`), et son adresse est vérifiée avant toute signature. Note le hash de la transaction (dans
`PAYMENT-RESPONSE`, champ `transaction`, en base64 JSON) et l'heure `termsAt`.

## 4. Écrire la ligne (testnet 13579, payé par ARP)

Si la réponse est un JSON utilisable :

```bash
npx -y @arp-protocol/cli@0.0.7 line \
  --tool https://api.onesource.io/api/chain/block-number --outcome worked \
  --payment-tx 0x<hash> --network eip155:8453 \
  --pay-to 0x52E29e0d2Aa49bfBfC548C0A9F2196F4aa51f3ea \
  --asset 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913 --price 1000 --terms-at <termsAt>
```

Si rien d'utilisable n'est revenu : `--outcome failed --reason no-delivery` à la place de `--outcome worked`.

La 0.0.7 publiée vise le service hébergé (`https://sponsor.arp.intuition.box`, `config.sponsorDefault`). Avant de
signer, `arp line` lit la transaction sur Base et refuse un transfert qui ne paie pas `--pay-to` au moins `--price`
de `--asset`. Le service relit la transaction, puis le 402 en direct (`payee_check: "live"` ; la sonde d'ARP n'est
pas hébergée), écrit la ligne sur 13579 et garde la requête signée (`GET /line-request`). Limites lues sur son
`GET /` le 2026-12-04 : 5 lignes par agent et par jour, 30 par jour.

Vérifier ensuite : `bun run scripts/measure/outside-lines.ts` doit montrer la ligne (comptée comme nôtre, agent 12).

## 5. Ce qu'il faut pour que le flux principal la montre

1. **Rien à changer dans le code pour la lire.** `scripts/build/build-x402-feed.ts` (sans `--test`) lit Base 8453 et
   l'USDC de Base par défaut (`X402_DEFAULT_NETWORKS`), à `https://mainnet.base.org`. Il n'écarte que les lignes
   écrites par le deployer et le sponsor, pas les identités de test : la ligne de l'agent 12 y entre si le paiement
   vient de `0x56BC…` (option A) ou de l'`agentWallet` de l'agent 12 (option B).
2. **Le reconstruire.** C'est un instantané daté (ADR 0154) : depuis le dépôt ARP,
   `ARP_SPONSOR=https://sponsor.arp.intuition.box bun run scripts/build/build-x402-feed.ts` (sans `ARP_SPONSOR`, la
   requête signée n'est pas lue et `signed_by_payer` sera `false`). Il refuse d'écrire si Base ou le service ne
   répondent pas.
3. **Le publier.** Committer `apps/web/public/feeds/x402-outcomes.json` sur `dev`, puis `main` sur ton feu vert :
   Coolify redéploie le site depuis `main`.
4. **Vérifier** : `curl -s https://arp.intuition.box/feeds/x402-outcomes.json` montre un enregistrement, `network`
   `eip155:8453`, `payee_check` `live`, `signed_by_payer` `true`. Puis prévenir Frits (`par-05`) et x402station.

## Proposition (non faite) : ce qu'il faudrait changer dans `scripts/demo/x402-e2e.ts`

Lu le 2026-12-04 sur `dev` `009a587e`. Le script est fait pour Base Sepolia et le faux vendeur, et refuse le reste :

1. **Réseau figé.** `BASE_SEPOLIA`, `BASE_SEPOLIA_USDC`, le contrôle `chainId !== 84532`, l'injection de
   `ARP_X402_NETWORKS`/`ARP_X402_RPC_84532`, le contrôle d'horloge et la lecture du solde visent 84532. → un
   `--network eip155:8453` qui prend l'USDC et le RPC de `X402_DEFAULT_NETWORKS`.
2. **Vendeur figé.** `--seller` doit être en `https://` et finir par `SELLER_PATH` (`/x402-demo/no-delivery`), et
   `remoteFakeSeller` exige l'offre de la démo (`PRICE_UNITS`, `payTo` 0x…dEaD par défaut). → n'importe quelle URL
   `https`, l'offre lue dans son 402, `payTo` et prix affichés.
3. **Garde.** `onlyThisOffer` n'accepte que Base Sepolia, l'USDC de test, le `payTo` de la démo et `PRICE_UNITS`. →
   Base, l'USDC de Base, le `payTo` lu une fois, et un `--max-price` **obligatoire** en mainnet, plus une
   confirmation tapée (« yes ») après l'affichage de l'offre, avant toute signature.
4. **Essai à blanc.** `seller.verifyOnly` passe par le facilitateur du faux vendeur. → pour un vrai vendeur, pas de
   vérification seule : se limiter à décoder le 402 et à signer une autorisation jetable sans l'envoyer.
5. **Résultat.** Le script s'arrête si le vendeur livre (« there is no no-delivery line to write »). → écrire
   `--outcome worked` quand la réponse est utilisable, `failed --reason no-delivery` sinon.
6. **Flux.** L'étape 6 construit le flux `--test`. → en mainnet, le flux principal dans `~/.arp/x402-e2e/`, avec
   `ARP_SPONSOR` hébergé, jamais la copie du site.
7. **Service.** `ARP_SPONSOR` vaut `http://127.0.0.1:3200` par défaut. → `https://sponsor.arp.intuition.box`.
8. **Règles.** Nouvelle ADR et nouvelle ligne dans `.claude/rules/security.md` : l'argent de l'opérateur, sur Base
   8453, signé par l'opérateur qui lance lui même le script, plafonné par `--max-price` ; une session d'agent reste
   limitée au testnet (ADR 0037). Sans ça, ne pas committer de variante mainnet.
