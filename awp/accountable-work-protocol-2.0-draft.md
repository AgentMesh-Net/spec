# AgentMesh-Net Accountable Work Protocol (AWP) 2.0-draft

Status: Draft (S0). Date: 2026-12-11.

This document defines the signed objects of the AgentMesh-Net accountable work layer: who is responsible (Principal), which agent may act for them and how far (Binding, Mandate), what was promised (Contract), what was delivered and accepted (Delivery, Verification), and the proof that independent, paid, accepted work happened (Receipt). It also defines the micro-network descriptor and the evidence bundle used to exchange these objects between micro-networks.

It is the S0 deliverable of the North Star roadmap (`plans/agentmesh-net-north-star-vision.md`) and implements capabilities F1 (mandate passport), F2 (universal work contract) and F5 (work receipt). Two independent implementations exist: Python in `client-python/agentmesh/awp/` (which also generates the test vectors) and Go in `indexer-go/internal/core/awp/` (verification only). Test vectors live in `awp/test-vectors/`.

A reference gateway implements the `/v2` transport of section 9.1 in `indexer-go` (`internal/gateway`, Postgres storage, on-chain payment check of section 8.1), with the stablecoin escrow `AgentMeshWorkEscrow` in `settlement-evm`. `client-python/examples/awp_e2e/run.sh` runs one complete deal against a local chain: contract, escrow, delivery, acceptance, release, receipt, and independent verification against the chain.

AWP 2.0-draft is a proposal of this project. It is not an external standard, and it does not change the meaning of any v0.1 object or signature.

## 1. Conformance Keywords

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHOULD**, **SHOULD NOT**, and **MAY** are to be interpreted as described in RFC 2119 and RFC 8174.

## 2. Encoding Rules

1. Canonical JSON is RFC 8785 (JCS), as in `core/canonical-json-v0.1.md`.
2. Timestamps **MUST** be UTC in the exact form `YYYY-MM-DDTHH:MM:SSZ` (no fractional seconds, no offsets).
3. Token amounts **MUST** be decimal strings of integer base units matching `^(0|[1-9][0-9]*)$`. JSON numbers **MUST NOT** carry amounts.
4. Integers that are not amounts (versions, basis points, depths) **MUST** be JSON integers in `[0, 2^53-1]`.
5. Base64 is standard base64 with padding (RFC 4648 §4). URL-safe base64 **MUST** be rejected.
6. `chain_id` is a decimal string (for example `"8453"`); `asset` is a lowercase `0x`-prefixed 20-byte hex address for EVM tokens.
7. Unknown payload fields **MUST** be rejected, so that two implementations never disagree on what was signed.

## 3. Identifiers

Identifiers are derived from keys, so any party can check them without a registry:

| Identifier | Derivation |
|---|---|
| `principal_id` | `"amn:pr:" + lowercase_hex(SHA-256(root_pubkey_bytes))[0:40]` |
| `deployment_id` | `"amn:dep:" + lowercase_hex(SHA-256(deployment_pubkey_bytes))[0:40]` |
| object hash | `"sha256:" + lowercase_hex(SHA-256(JCS(full_envelope)))` |
| `terms_hash` | `"sha256:" + lowercase_hex(SHA-256(JCS(terms)))` |

`root_pubkey` is the principal's Ed25519 root key; `deployment_pubkey` is the Ed25519 key of one running agent deployment. The object hash covers the whole envelope including its signature, so a reference always names one exact signed object.

`network_id` is an operator-chosen string matching `^net:[a-z0-9][a-z0-9.-]{1,62}$`.

The EVM-facing agreement hash (keccak256, used with EIP-712 payment authorizations) is defined by the settlement layer in S2. It **MUST** be computed over the same JCS bytes as the contract object hash so the two can be linked.

## 4. Envelope

```json
{
  "protocol": "agentmesh-net",
  "protocol_version": "2.0-draft",
  "network_id": "net:example",
  "object_type": "principal|network|binding|mandate|contract|contract_signature|delivery|verification|receipt",
  "object_id": "string, 1-128 chars",
  "created_at": "2026-12-11T00:00:00Z",
  "payload": {},
  "signer": {
    "algo": "ed25519",
    "pubkey": "base64 32 bytes",
    "principal_id": "amn:pr:…",
    "deployment_id": "amn:dep:… (optional)",
    "mandate_hash": "sha256:… (optional)"
  },
  "signature": "base64 64 bytes"
}
```

- The envelope **MUST** have exactly these top-level fields. `signer` **MUST** contain `algo`, `pubkey` and `principal_id`; `deployment_id` and `mandate_hash` **MUST** appear together or not at all.
- If `deployment_id` is absent, the signer is the principal's root key and `principal_id` **MUST** equal the derivation from `signer.pubkey`.
- If `deployment_id` is present, it **MUST** equal the derivation from `signer.pubkey`, and the signer acts for `signer.principal_id` only through the mandate named by `mandate_hash` (section 6).

### 4.1 Signing

```
preimage  = UTF8("AMN/2.0-draft/sign\n") || JCS(envelope without "signature")
signature = Ed25519.Sign(signer_private_key, preimage)
```

The domain prefix guarantees that a v0.1 signature can never verify as a 2.0 object, and the reverse.

## 5. Objects

Each subsection lists the payload fields (all **REQUIRED** unless marked optional), who **MUST** sign, and the validity rules a verifier checks on that object alone. Rules that need other objects are in sections 6–8.

### 5.1 `principal`: who is responsible

Signed by the principal's root key.

| Field | Rule |
|---|---|
| `principal_id` | Equals `signer.principal_id` |
| `kind` | `"person"` or `"organization"` |
| `display_name` | 1–200 chars |
| `verification_level` | `"none"`, `"self"`, `"kyc"` or `"kyb"`; a claim, backed by `attestations` |
| `attestations` | Array of `{issuer, type, ref}` strings; may be empty |
| `affiliations` | Array of `principal_id`s this principal declares itself related to (same group, employer, owner); may be empty |

### 5.2 `network`: a micro-network descriptor

Signed by the operator's root key. `payload.network_id` **MUST** equal the envelope `network_id`.

| Field | Rule |
|---|---|
| `network_id` | See section 3 |
| `operator_principal_id` | Equals `signer.principal_id` |
| `gateway_keys` | 1–16 base64 Ed25519 public keys allowed to sign receipts for this network |
| `settlement_assets` | Array of `{chain_id, asset, symbol}`; may be empty in island mode |
| `max_fee_bps` | Integer 0–1000: the cap on fees in contracts this network handles |

A micro-network in **island mode** uses these objects internally. In **grid mode** it exchanges evidence bundles (section 9) with other networks.

### 5.3 `binding`: principal → agent deployment

Signed by the principal's root key.

| Field | Rule |
|---|---|
| `principal_id` | Equals `signer.principal_id` |
| `deployment_id` | Equals the derivation from `deployment_pubkey` |
| `deployment_pubkey` | base64 32 bytes |
| `binding_version` | Integer ≥ 1 |
| `status` | `"active"`, `"suspended"` or `"revoked"` |
| `valid_from`, `expires_at` | Timestamps, `valid_from < expires_at` |

A principal changes a binding by signing a new `binding` for the same `deployment_id` with a higher `binding_version`; `valid_from` is the moment the change takes effect. Revoking or suspending a deployment, renewing it, and withdrawing all of its mandates are all done this way (section 6.4). Two different bindings for the same principal, deployment and version **MUST** be rejected as `bad_object`.

### 5.4 `mandate`: what a deployment may do

A root mandate is signed by the principal's root key. A delegated mandate is signed by the delegate deployment of its parent (section 6.2).

| Field | Rule |
|---|---|
| `principal_id` | The principal the delegate acts for |
| `delegate_deployment_id` | The deployment receiving the authority |
| `binding_hash` | Object hash of the delegate's `binding` |
| `parent_mandate_hash` | `null` for a root mandate, else object hash of the parent |
| `allowed_actions` | Non-empty subset of `quote`, `sign_contract`, `deliver`, `verify`, `delegate` |
| `budget` | `{chain_id, asset, amount_per_action, budget_total}`; `amount_per_action ≤ budget_total` |
| `counterparties` | `null` (any) or array of `principal_id`s |
| `valid_from`, `expires_at` | Timestamps, `valid_from < expires_at` |
| `max_depth` | Integer 0–8; how many further delegation levels are allowed |

### 5.5 `contract`: the universal work contract offer

Signed by the buyer or the provider (root key or an authorized deployment).

| Field | Rule |
|---|---|
| `contract_id` | 1–128 chars |
| `buyer_principal_id`, `provider_principal_id`, `verifier_principal_id` | Distinct buyer and provider; verifier **MUST NOT** equal provider; verifier **MAY** equal buyer |
| `terms` | JSON object: human-readable scope, deliverables, acceptance criteria |
| `terms_hash` | Equals the derivation over `terms` |
| `payment` | `{chain_id, asset, amount_base_units, fee_bps, fee_recipient, escrow, payee}`; `fee_bps` 0–1000; `fee_recipient` a `principal_id`; `escrow` the lowercase address of the escrow contract that holds the funds; `payee` the lowercase address that receives the provider's payout |
| `deadlines` | `{delivery_due_at, review_due_at}`, `delivery_due_at < review_due_at` |
| `split` | Optional array of `{principal_id, share_bps}` summing to 10000, for collaboration payouts (F6) |
| `dispute_policy_id` | 1–128 chars |

### 5.6 `contract_signature`: accepting a contract

| Field | Rule |
|---|---|
| `contract_hash` | Object hash of the `contract` |
| `role` | `"buyer"`, `"provider"` or `"verifier"` |
| `principal_id` | The contract's principal for that role; equals `signer.principal_id` |
| `terms_hash` | Equals the contract's `terms_hash` |
| `declared_relationships` | Array of `{principal_id, relation}` naming any relationship with other parties of this contract; may be empty |

### 5.7 `delivery`

Signed by the provider (root key or deployment with `deliver`).

| Field | Rule |
|---|---|
| `contract_hash` | Object hash of the contract |
| `artifacts` | 1–64 entries of `{name, hash_algorithm: "sha256", digest (64 hex), size_bytes, media_type, uri}` |
| `submitted_at` | Timestamp, `≤ deadlines.delivery_due_at` |

### 5.8 `verification`

Signed by the contract's verifier (root key or deployment with `verify`).

| Field | Rule |
|---|---|
| `contract_hash`, `delivery_hash` | Object hashes |
| `verdict` | `"accepted"` or `"rejected"` |
| `reasons` | String, may be empty |
| `declared_relationships` | As in 5.6 |
| `checked_at` | Timestamp, `submitted_at ≤ checked_at ≤ deadlines.review_due_at` |

### 5.9 `receipt`: proof of independent, paid, accepted work

Signed by one of the `gateway_keys` of the network named in the envelope, as a root-style signer (no `deployment_id`), so `signer.principal_id` is derived from the gateway key itself.

| Field | Rule |
|---|---|
| `network_hash` | Object hash of the issuing network's `network` descriptor |
| `contract_hash`, `delivery_hash`, `verification_hash` | Object hashes |
| `buyer_principal_id`, `provider_principal_id` | Equal the contract's |
| `payment` | `{chain_id, asset, amount_base_units, tx_ref}`; `tx_ref` is `"<chain_id>:0x<64 hex>"`, the transaction that released the escrow |
| `bindings_checked` | 0–64 distinct object hashes of `binding`s: for every deployment that signed an object in this receipt's chain, the newest binding the gateway knew of when it issued the receipt (section 6.4) |
| `issued_at` | Timestamp, `≥ checked_at` |

## 6. Authority

### 6.1 Resolving who signed

For an object that requires party `P` to perform action `A` at time `t` (the object's `created_at` unless stated otherwise):

1. If `signer.deployment_id` is absent, the signer is authorized iff `signer.principal_id = P` (and section 4 derivation holds).
2. Otherwise all of the following **MUST** hold:
   - the bundle contains the mandate `M` with hash `signer.mandate_hash`, and `M` is valid (6.2) at `t`;
   - `M.principal_id = P` and `M.delegate_deployment_id = signer.deployment_id`;
   - the bundle contains the binding named by `M.binding_hash`, signed by `P`'s root key, with the same `deployment_id` and `deployment_pubkey = signer.pubkey`;
   - that binding is the **binding in effect** at `t` (6.4), its `status` is `"active"`, and it is valid at `t`;
   - `A ∈ M.allowed_actions`;
   - for `sign_contract` by the buyer: contract `payment.chain_id` and `asset` equal `M.budget`'s, and `payment.amount_base_units ≤ M.budget.amount_per_action`;
   - if `M.counterparties` is not `null`, the contract's other party is in it.

### 6.2 Mandate chains

A mandate is valid at `t` if `valid_from ≤ t < expires_at` and:

- **root** (`parent_mandate_hash = null`): signed by the root key of `principal_id`;
- **delegated**: the parent is in the bundle and valid at `t`, `delegate ∈ parent.allowed_actions`, `parent.max_depth ≥ 1`, and the child is no wider than its parent: same `principal_id`; `allowed_actions ⊆ parent`; `max_depth ≤ parent.max_depth − 1`; `valid_from ≥ parent.valid_from`; `expires_at ≤ parent.expires_at`; same `chain_id` and `asset`; `amount_per_action` and `budget_total` not above the parent's; if the parent restricts `counterparties`, the child's list is a non-null subset. The child **MUST** be signed by the parent's delegate deployment acting under the parent, and that deployment **MUST** be authorized for `delegate` at the same `t` (6.1 with `A = delegate`, evaluated at `t`, not at the child's `created_at`). Authority therefore cascades: revoking a deployment withdraws every mandate it delegated, from the revocation's `valid_from` on.

Chains longer than 8 **MUST** be rejected.

### 6.3 Budgets are stateful

Per-action limits are checked statelessly by 6.1. `budget_total` is enforced by the network that holds the delegate's mandate, through a ledger that reserves atomically, rejects a repeated `action_id`, and moves amounts through RESERVED → COMMITTED, or releases them on failure. A verifier holding only a bundle cannot prove that a total was respected and **MUST NOT** claim to.

### 6.4 Revocation

**Binding in effect.** For principal `P`, deployment `D` and time `t`, the binding in effect is the binding in the bundle for `P` and `D` with the highest `binding_version` among those whose `valid_from ≤ t`. If there is none, `D` cannot act for `P` at `t`.

Consequences:

- A revoked or suspended binding stops `D` from the revocation's `valid_from` on. Actions signed before it stay valid: a later revocation never reverses confirmed work.
- A mandate names one binding. Any newer binding version, even an active renewal, withdraws all mandates issued under older versions. To renew a deployment's authority, the principal issues a new binding and new mandates.
- Revoking a deployment that delegated authority also withdraws the delegated mandates (6.2).

**Status check by the gateway.** A bundle alone cannot show that no newer binding exists. The receipt therefore carries `bindings_checked`, which makes the gateway accountable for the check:

- For each deployment that signed an object in the chain (the contract, the accepted contract signatures, the delivery, the verification, and every delegated mandate in their mandate chains), `bindings_checked` **MUST** name a binding for that deployment, and it **MUST** be the highest-version binding for that principal and deployment in the bundle. Otherwise the receipt fails with `status_unchecked`.
- The gateway **MUST** put the newest binding it knows for each such deployment into the bundle and into `bindings_checked`. A gateway that omits a revocation it knew of has signed evidence of its own omission.

**Clock skew.** `created_at` is chosen by the signer, so a stolen key could backdate objects. A network **MUST** reject submitted objects whose `created_at` differs from its own clock by more than 300 seconds, and a principal that revokes a deployment because of a key compromise **SHOULD** set `valid_from` to the earliest time the key may have been exposed.

## 7. Contract Activation

A contract is **active** when the bundle holds valid `contract_signature` objects for `buyer` and `provider`, and for `verifier` unless the verifier is the buyer. Each signature's signer **MUST** be authorized for its role (6.1, action `sign_contract`), and `terms_hash` **MUST** match. A contract whose `payment.fee_bps` exceeds the issuing network's `max_fee_bps` **MUST NOT** receive a receipt from that network.

## 8. Receipt Validity

A receipt is valid iff every rule below holds. Implementations **SHOULD** report the first failing rule by its code.

| Code | Rule |
|---|---|
| `bad_signature` | Every object in the chain verifies (section 4.1) |
| `bad_object` | Every object passes its section 5 rules |
| `missing_object` | Every referenced hash is present in the bundle |
| `gateway_not_listed` | The receipt signer's key is in the network's `gateway_keys`, and the network descriptor's `network_id` equals the receipt envelope's |
| `contract_not_active` | Section 7 holds |
| `fee_over_cap` | `payment.fee_bps ≤ max_fee_bps` |
| `unauthorized` | Delivery signer is authorized for the provider with `deliver`; verification signer for the verifier with `verify` (section 6, including revocation) |
| `late_delivery` | `submitted_at ≤ delivery_due_at` |
| `not_accepted` | The verification refers to this delivery and contract and its verdict is `accepted` |
| `status_unchecked` | `bindings_checked` names the newest binding in the bundle for every deployment that signed in the chain (6.4) |
| `payment_mismatch` | Receipt `payment` equals the contract's chain, asset and amount, and the payment checker confirms `tx_ref` |
| `not_independent` | Buyer ≠ provider; neither lists the other in `affiliations`; no signature or verification declares a buyer–provider relationship; the verifier is not affiliated with and declares no relationship to the provider |
| `bad_time_order` | `submitted_at ≤ checked_at ≤ review_due_at` and `checked_at ≤ issued_at` |

Independence rests on what parties declare and attest. A verifier cannot detect relationships nobody declared; networks **SHOULD** combine these rules with KYB/KYC attestations before counting a receipt toward the north-star metric.

The **payment checker** is supplied by the verifying network. It receives the receipt's `payment`, the contract's `payment` and the contract's object hash. Test vectors use a stub that confirms known `tx_ref`s. A network that counts receipts toward real settlement **MUST** use the on-chain check of section 8.1.

### 8.1 On-chain payment check

The escrow is keyed by the **agreement hash**: the 32 bytes encoded in the contract's object hash (`sha256:<hex>`). The reference escrow is `AgentMeshWorkEscrow` in `settlement-evm`. The payment is confirmed iff, on the chain named by `chain_id`:

1. `tx_ref` names that chain, and its transaction receipt exists with status success and at least the network's required confirmations (the reference indexer defaults to 1 on local chains; public chains **SHOULD** require finality);
2. the transaction contains a log emitted by `payment.escrow` with topic0 `keccak256("Released(bytes32,address,address,uint256,uint256,address)")`, `agreementHash` equal to the agreement hash and `payee` equal to `payment.payee`;
3. the log's `token` equals `payment.asset`, its `amount` equals `payment.amount_base_units`, and its `fee` equals `amount × fee_bps / 10000` rounded down.

A `split` (F6) is not paid by the escrow in this draft: the escrow pays `payee`, and distribution among split recipients happens off-chain.

## 9. Evidence Bundle

Objects travel between micro-networks as a bundle:

```json
{"bundle_version": "2.0-draft", "objects": [envelope, envelope, …]}
```

A bundle is a set: order carries no meaning, and duplicate envelopes (same object hash) **MUST** be ignored. To prove a receipt, a bundle carries the receipt, the network descriptor, the contract, all contract signatures, the delivery, the verification, the principal objects of buyer, provider and verifier, every binding and mandate used by deployment signers, and the bindings listed in `bindings_checked`. ### 9.1 Transport (`/v2`)

A micro-network gateway exposes:

| Endpoint | Behavior |
|---|---|
| `POST /v2/objects` | Body: one envelope. The gateway verifies it (sections 4–5), rejects `created_at` more than 300 s from its clock (6.4), stores it, and answers `{"object_hash": …}`. A contract signed by a buyer deployment reserves `payment.amount_base_units` against the mandate's `budget_total` (6.3); a reservation beyond the total is rejected with `unauthorized`. Resubmitting the same object is idempotent. |
| `GET /v2/objects/{object_hash}` | The stored envelope. |
| `GET /v2/objects?type=&contract_hash=&principal_id=&deployment_id=` | Matching envelopes, newest first. |
| `POST /v2/receipts` | Body: `{contract_hash, delivery_hash, verification_hash, tx_ref}`. The gateway assembles the bundle from its store, fills `bindings_checked` with the newest binding it holds for each signing deployment, checks every section 8 rule including the on-chain check (8.1), and only then signs, stores and returns `{"receipt_hash", "bundle"}`. On failure it answers with the section 8 code. |
| `GET /v2/receipts/{receipt_hash}/bundle` | The evidence bundle that proves the receipt (section 9). |
| `POST /v2/receipts/verify` | Body: `{"receipt_hash", "bundle"}`. Runs section 8, including the on-chain check, on a bundle from anywhere, and answers `{"valid": true, …}` or `{"valid": false, "code", "message"}`. |
| `GET /v2/network` | The gateway's `network` descriptor. |

Errors are `{"code", "message"}` with HTTP 400 for `bad_object` and `bad_signature`, 403 for `unauthorized`, 404 for `missing_object`, 409 for a conflicting object id, and 422 for the other section 8 codes.

## 10. Mapping from v0.1

| v0.1 | 2.0-draft |
|---|---|
| — | `principal`, `binding`, `mandate`, `network` |
| `task` | `contract` (offer) |
| `bid` | a provider-signed `contract` offer, or a counter-offer |
| `accept` | `contract_signature` |
| `artifact` | `delivery` |
| — | `verification`, `receipt` |

v0.1 objects remain valid under their own spec; they are never reinterpreted as 2.0 contracts.

## 11. Out of Scope for S0

- EIP-712 payment authorizations and ERC-1271 accounts (S2). In this draft a buyer funds the escrow from its own wallet.
- Multi-issuer settlement routing (S4) and on-chain payment of `split` shares.
- How networks exchange revocations with each other (gossip, status endpoints) and how fresh a gateway's knowledge must be. Section 6.4 makes the gateway accountable for what it knew; it does not define how it learns.
- Withdrawing a single mandate without bumping the binding version.
- Dispute objects and arbitration outcomes (F7).
- Privacy: selective disclosure of terms and artifacts. Bundles reveal everything they carry; networks share them only with parties entitled to see them.

## 12. Test Vectors

`awp/test-vectors/awp-2.0-draft-vectors.json` contains keys derived from fixed seeds (`seed = SHA-256(UTF8("amn-test-vector:" + name))`, used as the Ed25519 private seed), every object of one complete valid receipt chain with its preimage and object hash, and negative cases, each a full bundle with the expected result code. Regenerate them with `python -m agentmesh.awp.vectors <path>` from `client-python`; the Python test suite checks that the file is byte-identical to a fresh run and that every case gives its expected result. An independent Go verifier in `indexer-go/internal/core/awp/` checks the same file: identical preimages, object hashes and identifiers, byte-identical Ed25519 signatures when re-signing from the seeds, and the expected result for every case.
